const express = require("express");
const router = express.Router();
const booksController = require("../controllers/booksControllers");

router.get("/", booksController.getIndex);
router.get("/newBook", booksController.getNewBooks);
router.post("/newBook", booksController.addBook);
router.post("/books", booksController.bookActionController);
router.get("/showBooks", booksController.showBooks);
router.get("/editBook/:id", booksController.editBook);
router.post("/editBook/:id", booksController.bookActionController);
router.get("/selectBook", booksController.selectBook);
router.get("/deleteBook/:id", booksController.deleteBook);

module.exports = router;
