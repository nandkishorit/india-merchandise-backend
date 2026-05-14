const adminBuyerSellersService = require('../../services/admin/adminBuyerSellers.service');

exports.getAllBuyers = async (req, res) => {
  
  try {
    console.log('request++++');
    const data = await adminBuyerSellersService.getAllBuyers();
    
    res.status(200).json({
      success: true,
      buyers:data
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// exports.createSellers = async (req, res) => {
//   try {
//     const data = await sellerProductsService.createSellers(req.body);
//     res.json({ success: true, data });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

exports.getBuyerById = async (req, res) => {
  try {
    const userId = req.params.userId;
    console.log('uId+++',userId);
    const data = await adminBuyerSellersService.getBuyerById(userId);
    res.json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

