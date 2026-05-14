const adminProductsService = require('../../services/admin/adminProducts.service');

exports.getAllProducts = async (req, res) => {
  try {
    const filters = {
      page: req.query.page,
      limit: req.query.limit,
      category_id: req.query.category_id,
      search: req.query.search
    };

    const data = await adminProductsService.getAllProducts(filters);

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

exports.updateProductStatus = async (req, res) => {
  try {
    
    const { ids,verificationStatus } = req.body;
    console.log('idss-----',ids);
    const result = await adminProductsService.updateProductStatus(ids, verificationStatus);

    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.bulkUpdateProductStatus = async (req, res) => {
  try {
    const { ids, verificationStatus } = req.body;
    if (!ids || !Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        success: false,
        message: "ids array is required"
      });
    }

    if (!verificationStatus) {
      return res.status(400).json({
        success: false,
        message: "verificationStatus is required"
      });
    }

    const result = await adminProductsService.bulkUpdateProductStatus(
      ids,
      verificationStatus
    );

    res.json({
      success: true,
      message: "Products updated successfully",
      result
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

