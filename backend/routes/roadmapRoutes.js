const express = require('express');
const roadmapController = require('../controllers/roadmapController');
const auth = require('../middleware/auth');
const { aiRateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.use(auth);
router.post('/generate', aiRateLimiter, roadmapController.generateRoadmap);

module.exports = router;
