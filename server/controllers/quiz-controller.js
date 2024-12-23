// const Quiz = require('../models/quiz-models');

// exports.getQuestions = async (req, res) => {
//   try {
//     const questions = await Quiz.find({});
//     res.status(200).json(questions);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };


//working code
// const Quiz = require("../models/quiz-model");

// exports.getQuestions = async (req, res) => {
//   const { testId } = req.params;
//   try {
//     const questions = await Quiz.find({ testId });
//     res.status(200).json(questions);
//   } catch (error) {
//     res.status(400).json({ message: error.message });
//   }
// };



const Quiz = require("../models/quiz-model");

exports.getQuestions = async (req, res) => {
  const { testId } = req.params;
  try {
    // Fetch the questions for the given testId
    const questions = await Quiz.find({ testId });

    if (questions.length === 0) {
      return res.status(404).json({ message: "No questions found for this testId." });
    }

    res.status(200).json({ questions });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
