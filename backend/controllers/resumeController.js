const resumeService = require('../services/resumeService');

const analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'PDF file is required' });
    }
    const { targetRole } = req.body;
    const result = await resumeService.analyzeResume(
      req.user._id,
      req.file.buffer,
      req.file.originalname,
      targetRole
    );
    res.json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { analyzeResume };
