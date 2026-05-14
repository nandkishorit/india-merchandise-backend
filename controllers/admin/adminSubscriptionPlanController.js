const adminPlanService = require('../../services/admin/adminSubscriptionPlan.service');

exports.getAllSubscriptionPlan = async (req, res) => {
  try {
    const filters = {
      page: req.query.page,
      limit: req.query.limit,
      category_id: req.query.category_id,
      search: req.query.search
    };

    const data = await adminPlanService.getAllSubscriptionPlan(filters);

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

// exports.updateProductStatus = async (req, res) => {
//   try {
    
//     const { ids,verificationStatus } = req.body;
//     console.log('idss-----',ids);
//     const result = await adminProductsService.updateProductStatus(ids, verificationStatus);

//     res.json({ success: true, result });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

