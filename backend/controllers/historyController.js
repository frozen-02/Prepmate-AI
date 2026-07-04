const historyService = require('../services/historyService');

const getDSAResults = async (req, res) => {
  try {
    const result = await historyService.getDSAResults(req.user._id, req.query);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getHRResults = async (req, res) => {
  try {
    const result = await historyService.getHRResults(req.user._id, req.query);
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getDSAResultDetail = async (req, res) => {
  try {
    const result = await historyService.getDSAResultById(req.user._id, req.params.id);
    res.json(result);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

const getHRResultDetail = async (req, res) => {
  try {
    const result = await historyService.getHRResultById(req.user._id, req.params.id);
    res.json(result);
  } catch (error) {
    res.status(404).json({ message: error.message });
  }
};

module.exports = { getDSAResults, getHRResults, getDSAResultDetail, getHRResultDetail };
