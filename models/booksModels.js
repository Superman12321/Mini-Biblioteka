const { ObjectId } = require("mongodb");
const { getDB } = require("../data/conection");

async function getAllBooks() {
  const db = getDB();
  return await db.collection("books").find().sort({ createdAt: -1 }).toArray();
}

async function getBookId(id) {
  const db = getDB();
  return await db.collection("books").findOne({ _id: new ObjectId(id) });
}

async function getBooksByTitle(title) {
  const db = getDB();
  return await db.collection("books").find({ title: title }).toArray();
}

async function addBook(title, author, year, description, status) {
  const db = getDB();
  await db.collection("books").insertOne({
    title,
    author,
    year,
    description,
    status,
    createdAt: new Date(),
  });
}

async function deleteBook(id) {
  const db = getDB();
  await db.collection("books").deleteOne({ _id: new ObjectId(id) });
}

async function updateBook(id, title, author, year, description, status) {
  const db = getDB();
  await db
    .collection("books")
    .updateOne(
      { _id: new ObjectId(id) },
      { $set: { title, author, year, description, status } }
    );
}

module.exports = {
  getAllBooks,
  getBookId,
  getBooksByTitle,
  addBook,
  deleteBook,
  updateBook,
};
