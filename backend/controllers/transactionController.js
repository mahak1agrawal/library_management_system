const Transaction = require("../models/transaction");
const Book = require("../models/book");

exports.issueBook = async (req, res) => {
  const { userId, bookId, issueDate } = req.body;

  if (!bookId) return res.status(400).json({ msg: "Book required" });

  const issue = new Date(issueDate);
  const today = new Date();

  if (issue < today)
    return res.status(400).json({ msg: "Invalid issue date" });

  let returnDate = new Date(issue);
  returnDate.setDate(returnDate.getDate() + 15);

  const t = await Transaction.create({
    userId,
    bookId,
    issueDate,
    returnDate
  });

  await Book.findByIdAndUpdate(bookId, { available: false });

  res.json(t);
};

exports.returnBook = async (req, res) => {
  const { id } = req.params;

  const t = await Transaction.findById(id);

  let fine = 0;
  let today = new Date();

  if (today > t.returnDate) {
    fine = 100; // simple fixed fine
  }

  t.returned = true;
  t.fine = fine;
  await t.save();

  await Book.findByIdAndUpdate(t.bookId, { available: true });

  res.json({ msg: "Return processed", fine });
};