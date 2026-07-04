const DSAResult = require('../models/DSAResult');
const HRResult = require('../models/HRResult');

const getDSAResults = async (userId, { page = 1, limit = 10, difficulty, minScore, maxScore, startDate, endDate }) => {
  const filter = { userId };

  if (difficulty) filter.difficulty = difficulty;
  if (startDate || endDate) {
    filter.submittedAt = {};
    if (startDate) filter.submittedAt.$gte = new Date(startDate);
    if (endDate) filter.submittedAt.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;
  let results = await DSAResult.find(filter).sort({ submittedAt: -1 }).skip(skip).limit(parseInt(limit, 10));
  const total = await DSAResult.countDocuments(filter);

  if (minScore || maxScore) {
    results = results.filter((r) => {
      const score = r.feedback?.correctnessScore || 0;
      if (minScore && score < parseInt(minScore, 10)) return false;
      if (maxScore && score > parseInt(maxScore, 10)) return false;
      return true;
    });
  }

  return {
    results: results.map((r) => ({
      id: r._id,
      questionId: r.questionId,
      questionTitle: r.questionTitle,
      difficulty: r.difficulty,
      language: r.language,
      correctnessScore: r.feedback?.correctnessScore || 0,
      codeQualityScore: r.feedback?.codeQualityScore || 0,
      timeComplexity: r.feedback?.timeComplexity || 'N/A',
      spaceComplexity: r.feedback?.spaceComplexity || 'N/A',
      submittedAt: r.submittedAt,
    })),
    pagination: { page: parseInt(page, 10), limit: parseInt(limit, 10), total, pages: Math.ceil(total / limit) },
  };
};

const getHRResults = async (userId, { page = 1, limit = 10, minScore, maxScore, startDate, endDate }) => {
  const filter = { userId };

  if (startDate || endDate) {
    filter.submittedAt = {};
    if (startDate) filter.submittedAt.$gte = new Date(startDate);
    if (endDate) filter.submittedAt.$lte = new Date(endDate);
  }

  const skip = (page - 1) * limit;
  let results = await HRResult.find(filter).sort({ submittedAt: -1 }).skip(skip).limit(parseInt(limit, 10));
  const total = await HRResult.countDocuments(filter);

  if (minScore || maxScore) {
    results = results.filter((r) => {
      const score = r.feedback?.overallScore || 0;
      if (minScore && score < parseInt(minScore, 10)) return false;
      if (maxScore && score > parseInt(maxScore, 10)) return false;
      return true;
    });
  }

  return {
    results: results.map((r) => ({
      id: r._id,
      questionId: r.questionId,
      question: r.question,
      category: r.category,
      overallScore: r.feedback?.overallScore || 0,
      communicationScore: r.feedback?.communicationScore || 0,
      relevanceScore: r.feedback?.relevanceScore || 0,
      submittedAt: r.submittedAt,
    })),
    pagination: { page: parseInt(page, 10), limit: parseInt(limit, 10), total, pages: Math.ceil(total / limit) },
  };
};

const getDSAResultById = async (userId, id) => {
  const result = await DSAResult.findOne({ _id: id, userId });
  if (!result) throw new Error('Result not found');
  return result;
};

const getHRResultById = async (userId, id) => {
  const result = await HRResult.findOne({ _id: id, userId });
  if (!result) throw new Error('Result not found');
  return result;
};

module.exports = { getDSAResults, getHRResults, getDSAResultById, getHRResultById };
