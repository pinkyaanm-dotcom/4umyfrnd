const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, minlength: 6 },
    semester: { type: String, default: 'Semester 1' },
    completedTopics: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Student', studentSchema);
