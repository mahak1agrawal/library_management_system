const router = require("express").Router();
const { addBook, getBooks, updateBook } = require("../controllers/bookController");

router.post("/", addBook);
router.get("/", getBooks);
router.put("/:id", updateBook);

module.exports = router;