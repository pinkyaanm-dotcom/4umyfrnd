const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    author: { type: String, required: true },
    category: { type: String, required: true },
    difficulty: { type: String, default: 'Beginner' },
    description: { type: String, required: true },
    topics: [{ type: String }],
    link: { type: String },
    linkLabel: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
