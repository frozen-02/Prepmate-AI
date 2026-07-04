const User = require('../models/User');
const validator = require('validator');
const { generateToken, formatUser } = require('../utils/jwt');

const register = async (name, email, password) => {
  if (!name || !email || !password) {
    throw new Error('All fields are required');
  }
  if (!validator.isEmail(email)) {
    throw new Error('Invalid email address');
  }
  if (password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    throw new Error('Email already registered');
  }

  const avatar = User.generateAvatar(name);
  const user = await User.create({ name: name.trim(), email: email.toLowerCase(), password, avatar });
  const token = generateToken(user._id);

  return { token, user: formatUser(user) };
};

const login = async (email, password) => {
  if (!email || !password) {
    throw new Error('Email and password are required');
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user) {
    throw new Error('Invalid email or password');
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new Error('Invalid email or password');
  }

  const token = generateToken(user._id);
  return { token, user: formatUser(user) };
};

module.exports = { register, login };
