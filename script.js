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

function addToLibrary() {
    const newBook = new Book(title, author, pages,read);

    library.push(newBook);
}