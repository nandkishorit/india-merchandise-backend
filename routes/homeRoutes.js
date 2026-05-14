const {createBlog,blogListing} = require('../controllers/blogController');
var express = require('express');
//const { checkToken } = require("../../Middleware/checkToken");
const {} =require('express-validator');
var CryptoJS = require("crypto-js");
var router = express.Router();
 
/*****************Frontend**************************/

router.get('/',  function(req,res){
   res.render('front/home/index',{  });
});

router.get('/freelisting',  function(req,res){
    res.render('front/freelisting/add',{  });
 });

module.exports = router;

/*****************************************************/