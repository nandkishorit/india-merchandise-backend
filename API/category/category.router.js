const {createCategory,categoryListing} = require('./category.controller');
var express = require('express');
//const { checkToken } = require("../../Middleware/checkToken");
const {} =require('express-validator');
var CryptoJS = require("crypto-js");

var router = express.Router();

router.get('/listing',  categoryListing);
router.get('/add',  createCategory);
console.log('cate...');
// router.get('/',  function(req, res, next) {
//  console.log('testing...');
//  res.render('users/lists', { title: 'Express' });
// });
module.exports = router;
