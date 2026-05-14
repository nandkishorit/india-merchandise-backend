var express = require('express');
const authController = require('../controllers/authController');

var router = express.Router();

router.post('/login', authController.login);

module.exports = router;
