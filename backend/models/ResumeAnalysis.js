const mongoose = require('mongoose');

const resumeAnalysisSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    fileName: { type: String, required: true },
    targetRole: { type: String, required: true },
    analysis: {
      extractedSkills: [String],
      experienceLevel: String,
      strengths: [String],
      weaknesses: [String],
      missingSkills: [String],
      matchScore: Number,
      suggestions: [String],
      overallFeedback: String,
    },
    analyzedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ResumeAnalysis', resumeAnalysisSchema);
