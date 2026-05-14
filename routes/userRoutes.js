const { check, validationResult } = require('express-validator');
const {userListing,login} = require('../controllers/userController');
var express = require('express');
const { checkToken } = require("../middleware/checkToken");
const {} =require('express-validator');
var CryptoJS = require("crypto-js");

var router = express.Router();

/**************main admin front page*****************/
router.get('/',  function(req,res){
    res.render('login',{message:''});
 });

router.post('/login', [
    check('username', 'Username is required').not().isEmpty(),
    check('password', 'Password is required').not().isEmpty(),
], login);

router.get('/users/listing',  userListing);

module.exports = router;
