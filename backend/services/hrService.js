const hrQuestions = require('../data/hrQuestions');
const HRResult = require('../models/HRResult');
const { callAI } = require('../utils/ai');

const getAllQuestions = () => hrQuestions;

const getQuestionById = (id) => hrQuestions.find((q) => q.id === parseInt(id, 10));

const getCategories = () => {
  const categories = {};
  hrQuestions.forEach((q) => {
    if (!categories[q.category]) categories[q.category] = [];
    categories[q.category].push(q);
  });
  return categories;
};

const evaluateAnswer = async (userId, questionId, answer) => {
  const question = getQuestionById(questionId);
  if (!question) {
    throw new Error('Question not found');
  }
  if (!answer || answer.trim().length < 50) {
    throw new Error('Answer must be at least 50 characters');
  }

  const systemPrompt = `You are an expert HR interview coach. Evaluate the behavioral interview answer and return ONLY valid JSON:
{
  "overallScore": number (0-100),
  "communicationScore": number (0-100),
  "relevanceScore": number (0-100),
  "starMethodScore": number (0-100),
  "strengths": ["point1", "point2"],
  "improvements": ["suggestion1", "suggestion2"],
  "starBreakdown": {
    "situation": "feedback on situation description",
    "task": "feedback on task description",
    "action": "feedback on action taken",
    "result": "feedback on result described"
  },
  "improvedAnswer": "A rewritten version using proper STAR method",
  "overallFeedback": "2-3 sentence summary"
}
Do not include any text outside the JSON object.`;

  const userPrompt = `Question: ${question.question}
Category: ${question.category}
Answer: ${answer}

Evaluate this answer for communication, relevance, and STAR method usage.`;

  let feedback;
  try {
    feedback = await callAI(systemPrompt, userPrompt);
  } catch (err) {
    console.error('❌ HR AI evaluation failed:', err.message);
    throw new Error('AI evaluation failed: ' + err.message);
  }

  const result = await HRResult.create({
    userId,
    questionId: question.id,
    question: question.question,
    category: question.category,
    answer,
    feedback,
  });

  return { feedback, resultId: result._id };
};

const generateFallbackFeedback = (answer, question) => {
  const wordCount = answer.trim().split(/\s+/).length;
  const hasStar = /situation|task|action|result|when|because|achieved|resulted/i.test(answer);
  const baseScore = Math.min(90, 40 + wordCount * 2 + (hasStar ? 20 : 0));

  return {
    overallScore: baseScore,
    communicationScore: Math.min(95, baseScore + 5),
    relevanceScore: Math.min(90, baseScore),
    starMethodScore: hasStar ? 75 : 40,
    strengths: wordCount > 80 ? ['Detailed response', 'Good effort in addressing the question'] : ['Concise answer'],
    improvements: hasStar ? ['Add quantifiable results', 'Be more specific about your role'] : ['Use the STAR method (Situation, Task, Action, Result)', 'Provide specific examples'],
    starBreakdown: {
      situation: hasStar ? 'Context is partially provided' : 'Missing clear situation context',
      task: hasStar ? 'Task is mentioned' : 'Clearly define your responsibility',
      action: 'Describe specific actions you took',
      result: 'Include measurable outcomes',
    },
    improvedAnswer: `When asked "${question.question}", structure your answer using STAR: Start with the Situation (context), explain your Task, describe your Actions in detail, and conclude with measurable Results.`,
    overallFeedback: hasStar
      ? 'Good attempt at structuring your answer. Focus on adding quantifiable results and being more specific.'
      : 'Your answer needs more structure. Use the STAR method to organize your response with specific examples.',
  };
};

module.exports = { getAllQuestions, getQuestionById, getCategories, evaluateAnswer };
