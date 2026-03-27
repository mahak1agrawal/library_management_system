const mongoose = require("mongoose");

const membershipSchema = new mongoose.Schema({
  userId: String,
  duration: String,
  status: { type: String, default: "active" }
});

module.exports = mongoose.model("Membership", membershipSchema);