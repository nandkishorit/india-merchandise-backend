const {sellerListing} = require('../controllers/sellerController');
var express = require('express');
const { checkToken } = require("../middleware/checkToken");
const {} =require('express-validator');
var CryptoJS = require("crypto-js");

var router = express.Router();
router.get('/listing',  sellerListing);
module.exports = router;
