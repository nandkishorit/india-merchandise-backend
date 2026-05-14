const adminCatalogService = require('../../services/admin/adminCatalog.service');

exports.getCategories = async (req, res) => {
  
  try {
    console.log('request++++');
    const data = await adminCatalogService.getCategories();
   

    res.status(200).json({
      success: true,
      category:data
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
    const data = await adminCatalogService.createCategory(req.body);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getSubCategories = async (req, res) => {
  console.log('request--------', res);
  try {
    // const filters = {
    //   page: req.query.page,
    //   limit: req.query.limit,
    //   category_id: req.query.category_id,
    //   search: req.query.search
    // };

    const data = await adminCatalogService.getSubCategories();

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

exports.createSubCategory = async (req, res) => {
  try {
    const data = await adminCatalogService.createSubCategory(req.body);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getSubProductType = async (req, res) => {
  console.log('request--------', res);
  try {
    // const filters = {
    //   page: req.query.page,
    //   limit: req.query.limit,
    //   category_id: req.query.category_id,
    //   search: req.query.search
    // };

    const data = await adminCatalogService.getSubProductType();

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

exports.createProductType = async (req, res) => {
  try {
    const data = await adminCatalogService.createProductType(req.body);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// exports.deleteProducts = async (req, res) => {
 
//   try {
//     const productId = req.query.productId;
//     console.log('pId++++++++++', productId);
//     const data = await sellerProductsService.deleteProducts(productId);
//     res.json({ success: true, data });
//   } catch (err) {
//     console.log('error+++++', err);
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

