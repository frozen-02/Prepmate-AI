const DSAResult = require('../models/DSAResult');
const HRResult = require('../models/HRResult');

const getSummary = async (userId) => {
  const [dsaResults, hrResults] = await Promise.all([
    DSAResult.find({ userId }).sort({ submittedAt: -1 }),
    HRResult.find({ userId }).sort({ submittedAt: -1 }),
  ]);

  const totalDSAAttempts = dsaResults.length;
  const totalHRAttempts = hrResults.length;

  const avgCorrectnessScore = totalDSAAttempts
    ? Math.round(dsaResults.reduce((sum, r) => sum + (r.feedback?.correctnessScore || 0), 0) / totalDSAAttempts)
    : 0;

  const avgCodeQualityScore = totalDSAAttempts
    ? Math.round(dsaResults.reduce((sum, r) => sum + (r.feedback?.codeQualityScore || 0), 0) / totalDSAAttempts)
    : 0;

  const avgHRScore = totalHRAttempts
    ? Math.round(hrResults.reduce((sum, r) => sum + (r.feedback?.overallScore || 0), 0) / totalHRAttempts)
    : 0;

  const dsaByDifficulty = {};
  ['Easy', 'Medium', 'Hard'].forEach((diff) => {
    const filtered = dsaResults.filter((r) => r.difficulty === diff);
    dsaByDifficulty[diff] = {
      attempts: filtered.length,
      avgScore: filtered.length
        ? Math.round(filtered.reduce((sum, r) => sum + (r.feedback?.correctnessScore || 0), 0) / filtered.length)
        : 0,
    };
  });

  const scoreHistory = buildScoreHistory(dsaResults, hrResults);
  const topicWiseStrength = buildTopicStrength(dsaResults);
  const streak = calculateStreak(dsaResults, hrResults);

  return {
    totalDSAAttempts,
    avgCorrectnessScore,
    avgCodeQualityScore,
    totalHRAttempts,
    avgHRScore,
    totalAttempts: totalDSAAttempts + totalHRAttempts,
    dsaByDifficulty,
    recentDSAResults: dsaResults.slice(0, 10).map(formatDSAResult),
    recentHRResults: hrResults.slice(0, 10).map(formatHRResult),
    scoreHistory,
    topicWiseStrength,
    streak,
  };
};

const buildScoreHistory = (dsaResults, hrResults) => {
  const dateMap = {};

  dsaResults.forEach((r) => {
    const date = r.submittedAt.toISOString().split('T')[0];
    if (!dateMap[date]) dateMap[date] = { dsaScores: [], hrScores: [] };
    dateMap[date].dsaScores.push(r.feedback?.correctnessScore || 0);
  });

  hrResults.forEach((r) => {
    const date = r.submittedAt.toISOString().split('T')[0];
    if (!dateMap[date]) dateMap[date] = { dsaScores: [], hrScores: [] };
    dateMap[date].hrScores.push(r.feedback?.overallScore || 0);
  });

  return Object.entries(dateMap)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-14)
    .map(([date, scores]) => ({
      date,
      dsaScore: scores.dsaScores.length
        ? Math.round(scores.dsaScores.reduce((a, b) => a + b, 0) / scores.dsaScores.length)
        : 0,
      hrScore: scores.hrScores.length
        ? Math.round(scores.hrScores.reduce((a, b) => a + b, 0) / scores.hrScores.length)
        : 0,
    }));
};

const buildTopicStrength = (dsaResults) => {
  const topicMap = {};
  dsaResults.forEach((r) => {
    const topic = r.difficulty || 'Unknown';
    if (!topicMap[topic]) topicMap[topic] = { scores: [], attempts: 0 };
    topicMap[topic].scores.push(r.feedback?.correctnessScore || 0);
    topicMap[topic].attempts++;
  });

  return Object.entries(topicMap).map(([topic, data]) => ({
    topic,
    avgScore: Math.round(data.scores.reduce((a, b) => a + b, 0) / data.scores.length),
    attempts: data.attempts,
  }));
};

const calculateStreak = (dsaResults, hrResults) => {
  const allDates = new Set();
  [...dsaResults, ...hrResults].forEach((r) => {
    allDates.add(r.submittedAt.toISOString().split('T')[0]);
  });

  const sortedDates = [...allDates].sort().reverse();
  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < sortedDates.length; i++) {
    const expected = new Date(today);
    expected.setDate(expected.getDate() - i);
    const expectedStr = expected.toISOString().split('T')[0];
    if (sortedDates.includes(expectedStr)) {
      streak++;
    } else if (i === 0 && sortedDates.includes(sortedDates[0])) {
      const diff = Math.floor((today - new Date(sortedDates[0])) / (1000 * 60 * 60 * 24));
      if (diff <= 1) streak = 1;
      break;
    } else {
      break;
    }
  }

  return streak;
};

const formatDSAResult = (r) => ({
  id: r._id,
  questionId: r.questionId,
  questionTitle: r.questionTitle,
  difficulty: r.difficulty,
  language: r.language,
  correctnessScore: r.feedback?.correctnessScore || 0,
  codeQualityScore: r.feedback?.codeQualityScore || 0,
  timeComplexity: r.feedback?.timeComplexity || 'N/A',
  submittedAt: r.submittedAt,
});

const formatHRResult = (r) => ({
  id: r._id,
  questionId: r.questionId,
  question: r.question,
  category: r.category,
  overallScore: r.feedback?.overallScore || 0,
  communicationScore: r.feedback?.communicationScore || 0,
  submittedAt: r.submittedAt,
});

module.exports = { getSummary };
