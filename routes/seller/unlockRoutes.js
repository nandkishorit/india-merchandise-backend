const express = require('express');
const router = express.Router();
const unlockController = require('../controllers/unlockController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/:id/unlock', authMiddleware, unlockController.unlockContact);

module.exports = router;