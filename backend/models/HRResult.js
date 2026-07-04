const mongoose = require('mongoose');

const starBreakdownSchema = new mongoose.Schema(
  {
    situation: String,
    task: String,
    action: String,
    result: String,
  },
  { _id: false }
);

const hrFeedbackSchema = new mongoose.Schema(
  {
    overallScore: Number,
    communicationScore: Number,
    relevanceScore: Number,
    starMethodScore: Number,
    strengths: [String],
    improvements: [String],
    starBreakdown: starBreakdownSchema,
    improvedAnswer: String,
    overallFeedback: String,
  },
  { _id: false }
);

const hrResultSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    questionId: { type: Number, required: true },
    question: { type: String, required: true },
    category: { type: String },
    answer: { type: String, required: true },
    feedback: hrFeedbackSchema,
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('HRResult', hrResultSchema);
