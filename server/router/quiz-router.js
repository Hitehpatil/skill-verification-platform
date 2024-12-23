const express = require('express');
const router = express.Router();
const quizController = require('../controllers/quiz-controller');

router.get('/:testId', quizController.getQuestions);

module.exports = router;