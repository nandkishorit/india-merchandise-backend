const sellerService = require('../../services/seller/seller.service');

exports.createProducts = async (req, res) => {
  try {
    const data = await sellerService.createProducts(req.body);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getProducts = async (req, res) => {
  try {
    const filters = {
      page: req.query.page,
      limit: req.query.limit,
      category_id: req.query.category_id,
      search: req.query.search
    };

    const data = await sellerService.getProducts(filters);

    res.status(200).json({
      success: true,
      data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.deleteProducts = async (req, res) => {
 
  try {
    const productId = req.query.productId;
    console.log('pId++++++++++', productId);
    const data = await sellerService.deleteProducts(productId);
    res.json({ success: true, data });
  } catch (err) {
    console.log('error+++++', err);
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getSubCatOnSelectCategory = async (req, res) => {
  try {
    console.log('request+++', req.params);
    const parentId= req.params.parentId;
    const data = await sellerService.getSubCatOnSelectCategory(parentId);
   

    res.status(200).json({
      success: true,
      subCategory:data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getProductType = async (req, res) => {
  try {
    console.log('request+++', req.params);
    const parentId= req.params.parentId;
    const data = await sellerService.getProductType(parentId);
    

    res.status(200).json({
      success: true,
      productType:data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.createCategory = async (req, res) => {
  try {
    console.log('request+++++', req.body);
    const data = await sellerProductsService.createCategory(req.body);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getSellers = async (req, res) => {
  
  try {
    console.log('request++++');
    const data = await sellerService.getSellers();

    res.status(200).json({
      success: true,
      sellers:data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.createSellers = async (req, res) => {
  try {
    const data = await sellerService.createSellers(req.body);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getSellerById = async (req, res) => {
  try {
    const userId = req.params.userId;
    console.log('uId+++',userId);
    const data = await sellerService.getSellerById(userId);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const productId = req.params.productId; 
    console.log('uId+++',productId);
    const data = await sellerService.getProductById(productId);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateStatusById = async (req, res) => {
  try {
    const userId = req.params.userId;
    const { approvalStatus } = req.body;

    if (!approvalStatus) {
      return res.status(400).json({
        success: false,
        message: "approvalStatus is required"
      });
    }

    const data = await sellerService.updateStatusById(userId, approvalStatus);

    res.json({
      success: true,
      message: "Status updated successfully",
      data
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.getSellerInquiries = async (req, res) => {
  try {
    
    // if (req.user.role !== 'seller') {
    //   return res.status(403).json({
    //     success: false,
    //     message: 'Only seller can access this API'
    //   });
    // }
    
    //const sellerId = req.user.id;
    const sellerId = req.params.sellerId;
    const data = await sellerService.getSellerInquiries(sellerId);

    res.json({
      success: true,
      data
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.getBuyerInquiriesOnSeller = async (req, res) => {
  console.log('request-----',req);
  try {
    
    // if (req.user.role !== 'seller') {
    //   return res.status(403).json({
    //     success: false,
    //     message: 'Only seller can access this API'
    //   });
    // }

    const inquiryId = req.params.inquiryId;
   // const productId = req.params.productId;
    console.log('Inquiry-------------',inquiryId);
    const data = await sellerService.getBuyerInquiriesOnSeller(inquiryId);

    res.json({
      success: true,
      data
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};