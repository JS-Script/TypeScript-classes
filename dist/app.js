"use strict";
class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getYear() {
        return this.year;
    }
}
class LibraryBook extends Book {
    constructor(title, author, year) {
        super(title, author, year);
        this.isCheckedOut = false;
    }
    checkout() {
        if (this.isCheckedOut) {
            return `Книга "${this.getTitle()}" выдана на руки`;
        }
        this.isCheckedOut = true;
        return `Книга "${this.getTitle()}" выдана на руки`;
    }
}
class DigitalBook extends Book {
    constructor(title, author, year) {
        super(title, author, year);
    }
    checkout() {
        return `Книга "${this.getTitle()}" загружена на устройство`;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    checkoutBook(title) {
        const foundBook = this.books.find(book => book.getTitle().toLowerCase() === title.toLowerCase());
        if (!foundBook) {
            throw new Error(`Книга с названием "${title}" не найдена в библиотеке`);
        }
        return foundBook.checkout();
    }
}
const library = new Library();
const paperBook = new LibraryBook("Война и мир", "Лев Толстой", 1869);
const digitalBook = new DigitalBook("TypeScript для начинающих", "Иван Иванов", 2023);
library.addBook(paperBook);
library.addBook(digitalBook);
console.log(library.checkoutBook("Война и мир"));
console.log(library.checkoutBook("TypeScript для начинающих"));
