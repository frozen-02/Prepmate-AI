const express = require('express');
const historyController = require('../controllers/historyController');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);
router.get('/dsa', historyController.getDSAResults);
router.get('/hr', historyController.getHRResults);
router.get('/dsa/:id', historyController.getDSAResultDetail);
router.get('/hr/:id', historyController.getHRResultDetail);

module.exports = router;
