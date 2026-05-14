const {createCategory,categoryListing} = require('../controllers/categoryController');
var express = require('express');
const { checkToken } = require("../middleware/checkToken");
const {} =require('express-validator');
var CryptoJS = require("crypto-js");

var router = express.Router();

router.get('/listing', categoryListing);

// router.get('/listing', (req, res) => {
//    const data = categoryListing();
//    console.log('response.....', data);
//    res.json({ data });
// });

router.get('/add',  function(req,res){
   res.render('category/add');
});

router.post('/add', createCategory);
//router.get('/add',  createCategory);
// router.get('/',  function(req, res, next) {
//  console.log('testing...');
//  res.render('users/lists', { title: 'Express' });
// });
module.exports = router;
