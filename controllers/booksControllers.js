const booksModel = require("../models/booksModels");
const { ObjectId } = require("mongodb");

async function getIndex(req, res) {
  const books = await booksModel.getAllBooks();
  res.render("pages/index", { books });
}

async function getNewBooks(req, res) {
  res.render("pages/newBook");
}

async function bookActionController(req, res) {
  const id = req.body.id;
  const title = req.body.title;
  const author = req.body.author;
  const year = req.body.year;
  const description = req.body.description;
  const status = req.body.status;

  await booksModel.updateBook(id, title, author, year, description, status);
  res.redirect("/");
}

async function addBook(req, res) {
  const { title, author, year, description, status } = req.body;
  await booksModel.addBook(title, author, year, description, status);
  res.redirect("/");
}

async function editBook(req, res) {
  const book = await booksModel.getBookId(new ObjectId(req.params.id));
  res.render("pages/editBook", { book });
}

async function selectBook(req, res) {
  const title = req.query.title;
  if (!title) {
    return res.render("pages/selectBook");
  }
  const books = await booksModel.getBooksByTitle(title);
  res.render("pages/showBooks", { books });
}

async function showBooks(req, res) {
  const books = await booksModel.getAllBooks();
  res.render("pages/showBooks", { books });
}

async function deleteBook(req, res) {
  const id = req.params.id;
  await booksModel.deleteBook(id);
}

module.exports = {
  getIndex,
  getNewBooks,
  bookActionController,
  addBook,
  editBook,
  selectBook,
  showBooks,
  deleteBook,
};
