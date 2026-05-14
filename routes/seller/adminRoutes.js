const express = require('express');
const router = express.Router();
const adminCatalogController = require('../../controllers/admin/adminCatalogController');
const adminProductsController = require('../../controllers/admin/adminProductsController');
const adminBuyerSellersController = require('../../controllers/admin/adminBuyerSellersController');
const adminEnquiryController = require('../../controllers/admin/adminEnquiryController');
const adminSubscriptionPlanController =  require('../../controllers/admin/adminSubscriptionPlanController');


/*************************Admin Category **************************/
router.get('/category/main',adminCatalogController.getCategories);
router.post('/category/main',adminCatalogController.createCategory);

/****************** Sub Category **************************************/
router.get('/subcategory/main',adminCatalogController.getSubCategories);
router.post('/subcategory/main',adminCatalogController.createSubCategory);

/*******************Product Type****************************************/
router.get('/producttype/main',adminCatalogController.getSubProductType);
router.post('/producttype/main',adminCatalogController.createProductType);

/*******************All Products****************************************/
router.get('/products',adminProductsController.getAllProducts);
//router.put('/products/status/:id',adminProductsController.updateProductStatus);
router.put('/products/status',adminProductsController.bulkUpdateProductStatus);
//router.post('/producttype/main',adminCatalogController.createProductType);

/***********************Buyer Details************************************ */
router.get('/buyers',adminBuyerSellersController.getAllBuyers);
router.get('/buyers/:userId',adminBuyerSellersController.getBuyerById);

/************************Enquiry Details*********************************/
router.get('/enquiry',adminEnquiryController.getAdminEnquiry);

/*************************Subscription Plan ******************************/
router.get('/subscriptionplan', adminSubscriptionPlanController.getAllSubscriptionPlan);

module.exports = router;
