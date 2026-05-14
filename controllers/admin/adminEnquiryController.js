const adminEnquiryService = require('../../services/admin/adminEnquiry.service');

exports.getAdminEnquiry = async (req, res) => {
  try {
  
    // if (req.user.role !== 'seller') {
    //   return res.status(403).json({
    //     success: false,
    //     message: 'Only seller can access this API'
    //   });
    // }

    // const sellerId = req.user.id;
    // const sellerId = 2;
    const data = await adminEnquiryService.getAdminEnquiry();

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