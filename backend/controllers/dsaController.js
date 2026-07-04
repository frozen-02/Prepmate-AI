const dsaService = require('../services/dsaService');

const getQuestions = async (req, res) => {
  try {
    const questions = dsaService.getAllQuestions();
    const attemptedIds = await dsaService.getUserAttemptedIds(req.user._id);
    res.json({ questions, attemptedIds });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getQuestion = async (req, res) => {
  try {
    const question = dsaService.getQuestionById(req.params.id);
    if (!question) return res.status(404).json({ message: 'Question not found' });
    res.json(question);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const runCode = async (req, res) => {
  try {
    const { code, language, input } = req.body;
    if (!code || !language) {
      return res.status(400).json({ message: 'Code and language are required' });
    }
    const result = await dsaService.runCode(code, language, input || '');
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const submitSolution = async (req, res) => {
  try {
    const { questionId, code, language } = req.body;
    if (!questionId || !code || !language) {
      return res.status(400).json({ message: 'questionId, code, and language are required' });
    }
    const result = await dsaService.evaluateCode(req.user._id, questionId, code, language);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getQuestions, getQuestion, runCode, submitSolution };
