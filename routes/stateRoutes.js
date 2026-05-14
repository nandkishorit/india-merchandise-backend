const {stateListing} = require('../controllers/stateController');
var express = require('express');
//const { checkToken } = require("../../Middleware/checkToken");
const {} =require('express-validator');
var CryptoJS = require("crypto-js");
var router = express.Router();
/*****************************************/
const multer  = require('multer');
var storage = multer.diskStorage({
   destination: function (req, file, cb) {
      cb(null, "./public/uploads");
   },
   filename: function (req, file, cb) {
      cb(null, Date.now()+'_'+file.originalname);
   }
})
const upload = multer({ storage: storage });

const uploadSingleImage = upload.single('image_path');
 
/*****************Backend**************************/
router.get('/listing',  stateListing);

// router.get('/add',  function(req,res){
//    res.render('blog/add',{title:'Nand'});
// });
// router.post('/add', upload.single('image_path'), createBlog);

module.exports = router;
