const mongoose = require('mongoose');

const aiToolSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    features: [{ type: String }],
    howToUse: { type: String },
    advantages: { type: String },
    pricing: { type: String },
    officialUrl: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AiTool', aiToolSchema);
