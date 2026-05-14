const express = require('express');
const router = express.Router();
const enquiryController = require('../../controllers/enquiry/enquiryController');


/************************Products*********************************** */
router.post('/enquiry', enquiryController.createEnquiry);
// router.get('/enquiry', enquiryController.getEnquiry);

module.exports = router;