const express = require('express');
const router = express.Router();
const sellerController = require('../../controllers/seller/sellerController');
const unlockController = require('../../controllers/seller/unlockController');
const subscriptionController = require('../../controllers/seller/sellerSubscriptionController');

/************************Products************************************/
router.post('/products', sellerController.createProducts);
router.get('/products', sellerController.getProducts);
router.delete('/products', sellerController.deleteProducts);
router.get('/products/:productId', sellerController.getProductById);
/*************************Sub Category Onselected Category**************************/
router.get('/category/sub/:parentId',sellerController.getSubCatOnSelectCategory);
router.get('/category/type/:parentId',sellerController.getProductType);
/***************************Seller Users***********************************/
router.get('/users',sellerController.getSellers);
router.post('/users',sellerController.createSellers);
router.get('/users/:userId',sellerController.getSellerById);
router.put('/approval/:userId',sellerController.updateStatusById);

/*****************************Enquiry By Seller*****************************************/
router.get('/enquiry/:sellerId',sellerController.getSellerInquiries);
//router.get('/enquiry/:buyerId/:productId',sellerController.getBuyerInquiriesOnSeller);
router.get('/enquiry/:inquiryId',sellerController.getBuyerInquiriesOnSeller);

/********************************Unlock contact by seller of buyer*********************/
router.post('/:enquiryId/unlock', unlockController.unlockContact);


router.post(
  '/subscription/create-order',
  subscriptionController.createOrder
);

router.post('/subscription/verify-payment',subscriptionController.verifyPayment);

router.get('/subscription/current-plan/:sellerId',subscriptionController.currentPlan);

module.exports = router;
