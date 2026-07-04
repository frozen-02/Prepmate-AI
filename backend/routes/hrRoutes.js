const express = require('express');
const hrController = require('../controllers/hrController');
const auth = require('../middleware/auth');
const { aiRateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.use(auth);
router.get('/questions', hrController.getQuestions);
router.post('/evaluate', aiRateLimiter, hrController.evaluateAnswer);

module.exports = router;
