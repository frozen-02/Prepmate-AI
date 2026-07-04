const authService = require('../services/authService');
const { sanitizeObject } = require('../utils/sanitize');

const register = async (req, res) => {
  try {
    const { name, email, password } = sanitizeObject(req.body);
    const result = await authService.register(name, email, password);
    res.status(201).json(result);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = sanitizeObject(req.body);
    const result = await authService.login(email, password);
    res.json(result);
  } catch (error) {
    res.status(401).json({ message: error.message });
  }
};

module.exports = { register, login };
