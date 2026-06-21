const STORAGE_KEY = 'BOOKSHELF_APPS';

let books = [];

document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('bookForm');
    const checkbox = document.getElementById('bookFormIsComplete');
    const submitSpan = document.querySelector('#bookFormSubmit span');

    checkbox.addEventListener('change', function () {
        submitSpan.innerText = checkbox.checked ? 'Selesai dibaca' : 'Belum selesai dibaca';
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        addBook();
    });

    const searchForm = document.getElementById('searchBook');
    searchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        searchBook();
    });

    if (isStorageExist()) {
        loadDataFromStorage();
    }
});

function isStorageExist() {
    if (typeof Storage === undefined) {
        alert('Browser tidak mendukung local storage');
        return false;
    }
    return true;
}

function generateId() {
    return +new Date();
}

function generateBookObject(id, title, author, year, isComplete) {
    return {
        id,
        title,
        author,
        year,
        isComplete,
    };
}

function addBook() {
    const title = document.getElementById('bookFormTitle').value;
    const author = document.getElementById('bookFormAuthor').value;
    const year = Number(document.getElementById("bookFormYear").value); 
    const isComplete = document.getElementById('bookFormIsComplete').checked;

    const id = generateId();
    const bookObject = generateBookObject(id, title, author, year, isComplete);

    books.push(bookObject);

    document.getElementById('bookForm').reset();

    saveData();
    renderBooks();
};

function makeBookElement(book) {
    const container = document.createElement('div');
    container.setAttribute('data-bookid', book.id);
    container.setAttribute('data-testid', 'bookItem');

    const title = document.createElement('h3');
    title.setAttribute('data-testid', 'bookItemTitle');
    title.innerText = book.title;

    const author = document.createElement('p');
    author.setAttribute('data-testid', 'bookItemAuthor');
    author.innerText = 'Penulis: ' + book.author;

    const year = document.createElement('p');
    year.setAttribute('data-testid', 'bookItemYear');
    year.innerText = 'Tahun: ' + book.year;

    const buttonContainer = document.createElement('div');

    const completeButton = document.createElement('button');
    completeButton.setAttribute('data-testid', 'bookItemIsCompleteButton');
    completeButton.innerText = book.isComplete ? 'Belum selesai dibaca' : 'Selesai dibaca';

    completeButton.addEventListener('click', function () {
        toggleBookStatus(book.id);
    });

    const deleteButton = document.createElement('button');
    deleteButton.setAttribute('data-testid', 'bookItemDeleteButton');
    deleteButton.innerText = 'Hapus Buku';

    deleteButton.addEventListener('click', function () {
        deleteBook(book.id);
    });

    const editButton = document.createElement('button');
    editButton.setAttribute('data-testid', 'bookItemEditButton');
    editButton.innerText = 'Edit Buku';

    editButton.addEventListener('click', function () {
        editBook(book.id);
    });
    buttonContainer.append(completeButton, deleteButton, editButton);
    container.append(title, author, year, buttonContainer);
    return container;
};

function renderBooks(filteredBooks = books) {
    const incompleteList = document.getElementById('incompleteBookList');
    const completeList = document.getElementById('completeBookList');

    incompleteList.innerHTML = '';
    completeList.innerHTML = '';

    for (const book of filteredBooks) {
        const bookElement = makeBookElement(book);
        if (book.isComplete) {
        completeList.append(bookElement);
        } else {
        incompleteList.append(bookElement);
        }
    }
};

function toggleBookStatus(id) {
    const book = books.find((b) => b.id === id);
    if (!book) return;
    book.isComplete = !book.isComplete;
    saveData();
    renderBooks();
};

function deleteBook(id) {
    books = books.filter((book) => book.id !== id);

    saveData();
    renderBooks();
};

function editBook(id) {
    const book = books.find((b) => b.id === id);
    if (!book) return;

    const newTitle = prompt('Edit Judul Buku', book.title);
    const newAuthor = prompt('Edit Penulis', book.author);
    const newYear = Number(prompt("Edit Tahun", book.year));

    if (newTitle && newAuthor && newYear) {
        book.title = newTitle;
        book.author = newAuthor;
        book.year = newYear;
    }
    saveData();
    renderBooks();
};

function saveData() {
    if (isStorageExist()) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    }
};

function loadDataFromStorage() {
    const data = localStorage.getItem(STORAGE_KEY);

    if (data) {
        books = JSON.parse(data);
    }
    renderBooks();
};

function searchBook() {
    const keyword = document.getElementById('searchBookTitle').value.toLowerCase();
    const filtered = books.filter((book) => book.title.toLowerCase().includes(keyword));
    renderBooks(filtered);
};
