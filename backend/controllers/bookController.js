const Book = require("../models/book");

exports.addBook = async (req, res) => {
  const { title, author, type } = req.body;

  if (!title || !author)
    return res.status(400).json({ msg: "All fields required" });

  const book = await Book.create({ title, author, type });
  res.json(book);
};

exports.getBooks = async (req, res) => {
  const books = await Book.find();
  res.json(books);
};

exports.updateBook = async (req, res) => {
  const book = await Book.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(book);
};