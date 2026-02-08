interface IBook {
    getTitle(): string;
    getAuthor(): string;
    getYear(): number;
    checkout(): string;
}


abstract class Book implements IBook {
    protected title: string;
    protected author: string;
    protected year: number;

    constructor(title: string, author: string, year: number) {
        this.title = title;
        this.author = author;
        this.year = year;
    }

    abstract checkout(): string;

    getTitle(): string {
        return this.title;
    }

    getAuthor(): string {
        return this.author;
    }

    getYear(): number {
        return this.year;
    }
}


class LibraryBook extends Book {
    private isCheckedOut: boolean = false;

    constructor(title: string, author: string, year: number) {
        super(title, author, year);
    }

    checkout(): string {
        if (this.isCheckedOut) {
            return `Книга "${this.getTitle()}" выдана на руки`;
        }

        this.isCheckedOut = true;
        return `Книга "${this.getTitle()}" выдана на руки`;
    }
}


class DigitalBook extends Book {
    constructor(title: string, author: string, year: number) {
        super(title, author, year);
    }

    checkout(): string {
        return `Книга "${this.getTitle()}" загружена на устройство`;
    }
}


class Library {
    private books: IBook[] = [];


    addBook(book: IBook): void {
        this.books.push(book);
    }


    checkoutBook(title: string): string {

        const foundBook = this.books.find(book =>
            book.getTitle().toLowerCase() === title.toLowerCase()
        );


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