// DIALOG
const searchIcon = document.getElementById('search-icon');
const searchDialog = document.getElementById('search');
const searchInput = document.getElementById('search-input');
const searchForm = document.querySelector('dialog form');
// SEARCH
searchIcon.addEventListener('click', (event) => {
    searchDialog.showModal();
    searchInput.focus();
});
// // auto search
searchInput.addEventListener('input', () => {
    searchTerm = searchInput.value.toLowerCase();
    renderLibrary();
});




// LIBRARY
const library = [];
let searchTerm = '';
const addBook = document.getElementById('addbook');

addBook.addEventListener('click', (event) => {
    const title = document.getElementById('inputTitle').value;
    const author = document.getElementById('inputAuthor').value;
    const status = document.getElementById('inputStatus').value;
    
    if (!title.trim() || !author.trim()) return;

    const book = new Book(title, author, status);
    library.push(book);
    renderLibrary();

    document.getElementById('inputTitle').value = '';
    document.getElementById('inputAuthor').value = '';
    document.getElementById('inputStatus').value = 'Read';

})

function Book(title, author, read) {
    this.title = title;
    this.author = author;
    this.read = read;
    this.id = crypto.randomUUID();
};

Book.prototype.info = function () {
    return `${this.title} by ${this.author}. ${this.read}`;
}

Book.prototype.toggleRead = function () {
    this.read = this.read === 'Read' ? 'Not Read' : 'Read';
}



function renderLibrary() {

    const books = document.querySelector('.books');
    books.innerHTML = "";

    const filtered = library.filter(book =>
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm)
    );
    filtered.forEach((book) => {
        const row = document.createElement('div');
        row.classList.add('book-row');

        const titlePara = document.createElement('p');
        const authorPara = document.createElement('p');
        const statusBtn = document.createElement('button');

        // DELETE handler
        const delBtn = document.createElement('button');
        delBtn.textContent = "DELETE";
        delBtn.addEventListener('click', (event) => {
            const index = library.findIndex(b => b.id === book.id);

            if (index !== -1) {
                // remove from the library
                library.splice(index, 1);
            }

            renderLibrary();
        })

        // toggle read
        statusBtn.addEventListener('click', () => {
            book.toggleRead();
            renderLibrary();
        });

        titlePara.textContent = `${book.title}`;
        authorPara.textContent = `${book.author}`;
        statusBtn.textContent = book.read;
        statusBtn.classList.add('status-btn');
        
        row.appendChild(titlePara);
        row.appendChild(authorPara);
        row.appendChild(statusBtn);
        row.appendChild(delBtn);

        row.dataset.id = book.id;

        books.appendChild(row);
    })

}