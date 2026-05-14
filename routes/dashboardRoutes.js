// const {
//     createUser
// } = require('./user.controller');
var express = require('express');
const { checkToken } = require("../middleware/checkToken");
const {} =require('express-validator');
var CryptoJS = require("crypto-js");

var router = express.Router();

router.get('/', checkToken, function(req, res, next) {
  console.log('ckk...',checkToken);
  res.render('dashboards', { title: 'Express' });
});

module.exports = router;
