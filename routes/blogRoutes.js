const {createBlog,blogListing} = require('../controllers/blogController');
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
      //cb(null, Date.now()+'_'+file.originalname);
      cb(null, file.originalname);
   }
})
const upload = multer({ storage: storage });
// console.log('upl...',upload);
const uploadSingleImage = upload.single('image_path');
 
/*****************Backend**************************/
router.get('/listing',  blogListing);

router.get('/add',  function(req,res){
   res.render('blog/add',{title:'Nand'});
});
router.post('/add', upload.single('image_path'), createBlog);

/*****************Frontend**************************/
const posts = [
   { title: 'First Post', content: 'This is the content of the first post.' },
   { title: 'Second Post', content: 'This is the content of the second post.' }
];
//router.get('/blogs',  blogListing);
router.get('/',  function(req,res){
   res.render('front/blog/lists',{ posts });
});
module.exports = router;
