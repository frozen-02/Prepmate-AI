const mongoose = require('mongoose');

const feedbackSchema = new mongoose.Schema(
  {
    isCorrect: Boolean,
    correctnessScore: Number,
    timeComplexity: String,
    spaceComplexity: String,
    codeQualityScore: Number,
    strengths: [String],
    improvements: [String],
    betterApproach: String,
    overallFeedback: String,
  },
  { _id: false }
);

const executionResultSchema = new mongoose.Schema(
  {
    status: String,
    stdout: String,
    stderr: String,
    time: String,
    memory: String,
  },
  { _id: false }
);

const dsaResultSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    questionId: { type: Number, required: true },
    questionTitle: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'] },
    code: { type: String, required: true },
    language: { type: String, required: true },
    feedback: feedbackSchema,
    executionResult: executionResultSchema,
    submittedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DSAResult', dsaResultSchema);
