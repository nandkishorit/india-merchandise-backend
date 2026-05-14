var express = require('express');
const { productListing, productFilter } = require('../controllers/productController');
const {} = require('express-validator');
var CryptoJS = require('crypto-js');

var router = express.Router();

router.get('/listing',productListing);
router.get('/:name',productFilter);
router.get('/',productFilter)
module.exports = router;