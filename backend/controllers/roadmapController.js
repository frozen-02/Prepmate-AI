const roadmapService = require('../services/roadmapService');

const generateRoadmap = async (req, res) => {
  try {
    const { targetRole, currentSkills, experienceLevel, timelineWeeks } = req.body;
    const roadmap = await roadmapService.generateRoadmap(req.user._id, {
      targetRole,
      currentSkills,
      experienceLevel,
      timelineWeeks,
    });
    res.json(roadmap);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = { generateRoadmap };
