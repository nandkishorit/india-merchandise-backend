var express = require('express');
const { companyListing, updateCompany } = require('../controllers/companyController');


var router = express.Router();
const app = express();
app.use(express.json());

router.get('/listing',companyListing);
router.put('/:id',updateCompany);

module.exports = router;  