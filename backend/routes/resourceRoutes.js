const express = require('express');
const router = express.Router();
const {
  getTools,
  getBooks,
  submitQuiz,
  getQuizHistory,
  saveChat,
  getChatHistory,
} = require('../controllers/resourceController');
const { protect } = require('../middleware/authMiddleware');

router.get('/tools', getTools);
router.get('/books', getBooks);
router.post('/quizzes/submit', protect, submitQuiz);
router.get('/quizzes/history', protect, getQuizHistory);
router.post('/chat-history', protect, saveChat);
router.get('/chat-history', protect, getChatHistory);

module.exports = router;
