const {createSubCategory,subcategoryListing} = require('../controllers/subcategoryController');
const {categoryListing} = require('../models/categoryModel');
var express = require('express');
//const { checkToken } = require("../../Middleware/checkToken");
const {} =require('express-validator');
var CryptoJS = require("crypto-js");

var router = express.Router();

router.get('/listing',  subcategoryListing);

router.get('/add', function(req,res){
   categoryListing(null,function(err,response){
      console.log(response,'-------------');
      res.render('subcategory/add',{data:response.users});
   });
});

router.post('/add',createSubCategory);
// router.get('/',  function(req, res, next) {
//  console.log('testing...');
//  res.render('users/lists', { title: 'Express' });
// });

module.exports = router;
