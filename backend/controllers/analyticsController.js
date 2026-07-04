const analyticsService = require('../services/analyticsService');

const getSummary = async (req, res) => {
  try {
    const summary = await analyticsService.getSummary(req.user._id);
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSummary };
