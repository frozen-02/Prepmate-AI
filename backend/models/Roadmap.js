const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema(
  { title: String, url: String, type: String },
  { _id: false }
);

const weekSchema = new mongoose.Schema(
  {
    weekNumber: Number,
    theme: String,
    topics: [String],
    resources: [resourceSchema],
    goals: [String],
    estimatedHours: Number,
  },
  { _id: false }
);

const roadmapSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    targetRole: String,
    currentSkills: [String],
    experienceLevel: String,
    timelineWeeks: Number,
    roadmap: {
      title: String,
      totalWeeks: Number,
      weeks: [weekSchema],
      milestones: [String],
      tips: [String],
    },
    generatedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Roadmap', roadmapSchema);
