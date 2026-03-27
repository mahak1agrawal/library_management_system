const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  type: { type: String, enum: ["book", "movie"], default: "book" },
  available: { type: Boolean, default: true }
});

module.exports = mongoose.model("Book", bookSchema);