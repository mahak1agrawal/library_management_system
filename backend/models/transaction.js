const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  userId: String,
  bookId: String,
  issueDate: Date,
  returnDate: Date,
  returned: { type: Boolean, default: false },
  fine: { type: Number, default: 0 }
});

module.exports = mongoose.model("Transaction", transactionSchema);