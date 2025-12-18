// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
  isAvailable = true;
  constructor(title, author, isbn) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
  }
}

class Library {
  #books = [];
  #checkedOut = [];

  constructor(name) {
    this.name = name;
  }

  getBooks() {
    return this.#books;
  }

  getCheckedOut() {
    return this.#checkedOut;
  }

  addBook(book) {
    return this.#books.push(book);
  }

  checkoutBook(title) {
   let index = this.#books.findIndex((book) => book.title === title);
    if (index !== -1) {
      let checkout = this.#books.splice(index, 1)[0];
      this.#checkedOut.push(checkout);
      checkout.isAvailable = false;
      return true;
    }
    return false;
  }

  returnBook(title) {
   let index = this.#checkedOut.findIndex((book) => book.title === title);
    if (index !== -1) {
      let checkIn = this.#checkedOut.splice(index, 1)[0];
      this.#books.push(checkIn);
      checkIn.isAvailable = true;
      return true;
    }
    return false;
  }
}

module.exports = { Book, Library };
