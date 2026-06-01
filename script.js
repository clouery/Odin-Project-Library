// DIALOG
const searchIcon = document.getElementById('search-icon');
const searchDialog = document.getElementById('search');
const searchInput = document.getElementById('search-input');
const searchForm = document.querySelector('dialog form');
const addBook = document.getElementById('addbook');


searchIcon.addEventListener('click', (event) => {
    searchDialog.showModal();
    searchInput.focus();
});

// Search btn
// searchForm.addEventListener('submit', (event) => {
//     event.preventDefault(); //prevent refresh
//     const searchTerm = searchInput.value.trim().toLowerCase();

//     // search logic
// });

// auto search
searchInput.addEventListener('input', (event) => {
    const term = searchInput.value.toLowerCase();
    const match = library.filter((book) => {
        return book.title.toLowerCase().includes(term) || book.author.toLowerCase().includes(term);
    });

    console.log(match);
    // display in main
})




// LIBRARY
const library = [];


function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
};

Book.prototype.info = function () {
    return `${this.title} by ${this.author} has ${this.pages} pages. ${this.read}`;
}

addBook.addEventListener('click', ()=> {
    
})

function addToLibrary() {
    const newBook = new Book(title, author, pages, read);

    library.push(newBook);
}
