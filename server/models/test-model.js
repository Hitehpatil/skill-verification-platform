

const { Schema, model } = require("mongoose");

const TestSchema = new Schema({
  testName: { type: String, required: true },
  description: { type: String, required: true },
  testId: { type: String, required: true, unique: true }
});

const Test = model("Ram", TestSchema); 

module.exports = Test;
