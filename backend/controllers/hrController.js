const hrService = require('../services/hrService');

const getQuestions = async (req, res) => {
  try {
    const categories = hrService.getCategories();
    res.json({ categories, questions: hrService.getAllQuestions() });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const evaluateAnswer = async (req, res) => {
  try {
    const { questionId, answer } = req.body;
    if (!questionId || !answer) {
      return res.status(400).json({ message: 'questionId and answer are required' });
    }
    const result = await hrService.evaluateAnswer(req.user._id, questionId, answer);
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { getQuestions, evaluateAnswer };
