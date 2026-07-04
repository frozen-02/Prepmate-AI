const express = require('express');
const dsaController = require('../controllers/dsaController');
const auth = require('../middleware/auth');
const { aiRateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.use(auth);
router.get('/questions', dsaController.getQuestions);
router.get('/questions/:id', dsaController.getQuestion);
router.post('/run', dsaController.runCode);
router.post('/submit', aiRateLimiter, dsaController.submitSolution);

module.exports = router;
