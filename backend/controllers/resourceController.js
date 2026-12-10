const AiTool = require('../models/AiTool');
const Book = require('../models/Book');
const QuizResult = require('../models/QuizResult');
const ChatHistory = require('../models/ChatHistory');

exports.getTools = async (req, res) => {
  try {
    const tools = await AiTool.find().sort({ createdAt: -1 });
    res.json(tools);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching AI tools' });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching AI books' });
  }
};

exports.submitQuiz = async (req, res) => {
  try {
    const { quizName, score, total } = req.body;
    if (!quizName || score === undefined || !total) {
      return res.status(400).json({ message: 'Invalid quiz submission' });
    }
    const result = await QuizResult.create({
      student: req.userId,
      quizName,
      score,
      total,
    });
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: 'Error saving quiz result' });
  }
};

exports.getQuizHistory = async (req, res) => {
  try {
    const history = await QuizResult.find({ student: req.userId }).sort({ createdAt: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching quiz history' });
  }
};

exports.saveChat = async (req, res) => {
  try {
    const { question, answer } = req.body;
    if (!question || !answer) {
      return res.status(400).json({ message: 'Question and answer are required' });
    }
    const chat = await ChatHistory.create({
      student: req.userId,
      question,
      answer,
    });
    res.status(201).json(chat);
  } catch (err) {
    res.status(500).json({ message: 'Error saving chat history' });
  }
};

exports.getChatHistory = async (req, res) => {
  try {
    const chats = await ChatHistory.find({ student: req.userId }).sort({ createdAt: -1 }).limit(30);
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching chat history' });
  }
};
