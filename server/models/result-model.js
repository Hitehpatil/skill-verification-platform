
const mongoose = require("mongoose");

const resultSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },  // Store email
  score: { type: Number, required: true },
  totalQuestions: { type: Number, required: true },
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Result", resultSchema);
