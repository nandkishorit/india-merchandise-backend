// const {
//     createUser
// } = require('./user.controller');
var express = require('express');
//const { checkToken } = require("../../Middleware/checkToken");
const {} =require('express-validator');
var CryptoJS = require("crypto-js");

var router = express.Router();

router.get('/',  function(req, res, next) {
    console.log('demo......1');
  res.render('dashboard/dashboard', { title: 'Express' });
});

module.exports = router;
