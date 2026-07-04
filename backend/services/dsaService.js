const questions = require('../data/questions');
const DSAResult = require('../models/DSAResult');
const { callAI } = require('../utils/ai');
const { executeCode } = require('../utils/judge0');

const getAllQuestions = () => questions;

const getQuestionById = (id) => questions.find((q) => q.id === parseInt(id, 10));

const getUserAttemptedIds = async (userId) => {
  const results = await DSAResult.find({ userId }).distinct('questionId');
  return results;
};

const runCode = async (code, language, input) => {
  return executeCode(code, language, input);
};

const evaluateCode = async (userId, questionId, code, language) => {
  const question = getQuestionById(questionId);
  if (!question) {
    throw new Error('Question not found');
  }

  let executionResult = { status: 'Not Run', stdout: '', stderr: '', time: 'N/A', memory: 'N/A' };
  if (question.testCases.length > 0) {
    executionResult = await executeCode(code, language, question.testCases[0].input);
  }

  const systemPrompt = `You are an expert coding interview evaluator. Analyze the submitted code and return ONLY valid JSON with this exact structure:
{
  "isCorrect": boolean,
  "correctnessScore": number (0-100),
  "timeComplexity": "O(...)",
  "spaceComplexity": "O(...)",
  "codeQualityScore": number (0-100),
  "strengths": ["point1", "point2"],
  "improvements": ["suggestion1", "suggestion2"],
  "betterApproach": "explanation or 'Your approach is optimal'",
  "overallFeedback": "2-3 sentence summary"
}
Do not include any text outside the JSON object.`;

  const userPrompt = `Question: ${question.title} (${question.difficulty})
Description: ${question.description}
Constraints: ${question.constraints.join(', ')}
Test Cases: ${JSON.stringify(question.testCases)}
Expected Output: ${question.testCases[0]?.expectedOutput || 'N/A'}
Execution Result: ${JSON.stringify(executionResult)}

Submitted Code (${language}):
${code}

Evaluate this solution thoroughly.`;

  let feedback;
  try {
    feedback = await callAI(systemPrompt, userPrompt);
  } catch (err) {
    console.error('❌ DSA AI evaluation failed:', err.message);
    throw new Error('AI evaluation failed: ' + err.message);
  }


  const result = await DSAResult.create({
    userId,
    questionId: question.id,
    questionTitle: question.title,
    difficulty: question.difficulty,
    code,
    language,
    feedback,
    executionResult,
  });

  return { feedback, executionResult, resultId: result._id };
};

const generateFallbackFeedback = (code, executionResult, question) => {
  const hasCode = code.trim().length > 20;
  const isAccepted = executionResult.status?.includes('Accepted');
  const score = isAccepted ? 85 : hasCode ? 45 : 10;

  return {
    isCorrect: isAccepted,
    correctnessScore: score,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
    codeQualityScore: hasCode ? 70 : 20,
    strengths: hasCode ? ['Code structure is present', 'Attempt shows understanding of the problem'] : [],
    improvements: isAccepted ? ['Add edge case handling', 'Consider optimizing further'] : ['Review the algorithm approach', 'Test with provided examples'],
    betterApproach: isAccepted ? 'Your approach is optimal' : 'Consider using a hash map or two-pointer technique depending on the problem',
    overallFeedback: isAccepted
      ? 'Good solution! Your code executes correctly. Focus on code readability and edge cases.'
      : 'Your solution needs improvement. Review the problem constraints and test with the provided examples.',
  };
};

module.exports = {
  getAllQuestions,
  getQuestionById,
  getUserAttemptedIds,
  runCode,
  evaluateCode,
};
