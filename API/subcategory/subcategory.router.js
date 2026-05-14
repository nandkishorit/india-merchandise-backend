const subcategoryController = require('./subcategory.controller');
var express = require('express');
//const { checkToken } = require("../../Middleware/checkToken");
const {} =require('express-validator');
var CryptoJS = require("crypto-js");

var router = express.Router();

router.get('/listing',  subcategoryController.subcategoryListing);

// router.get('/',  function(req, res, next) {
//  console.log('testing...');
//  res.render('users/lists', { title: 'Express' });
// });

module.exports = router;
