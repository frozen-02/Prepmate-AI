require('dotenv').config();
const mongoose = require('mongoose');

const questions = require('./questions');
const hrQuestions = require('./hrQuestions');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');
    console.log(`DSA Questions loaded: ${questions.length}`);
    console.log(`HR Questions loaded: ${hrQuestions.length}`);
    console.log('Seed data verified successfully!');
    console.log('Note: Questions are served from data files, no DB seeding needed.');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error.message);
    process.exit(1);
  }
};

seed();
