const express = require('express');
const resumeController = require('../controllers/resumeController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const { aiRateLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

router.use(auth);
router.post('/analyze', aiRateLimiter, upload.single('resume'), resumeController.analyzeResume);

module.exports = router;
