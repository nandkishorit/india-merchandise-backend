
const sellerSubscriptionService = require('../../services/seller/sellerSubscription.service');

exports.createOrder = async (req, res) => {
  console.log('response+++++', req.body);
  try {
    const response = await sellerSubscriptionService.createOrder(req.body);
    res.json({
      success: true,
      data: response
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    console.log('request----------', req.body);
    const response = await sellerSubscriptionService.verifyPayment(req.body);
    res.json({
      success: true,
      data: response
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      message: err.message
    });

  }
};

exports.currentPlan = async (req, res) => {
  try {
    const sellerId= req.params.sellerId;
    const currentPlan = await sellerSubscriptionService.currentPlan(sellerId);
    return res.status(200).json({
      success: true,
      data: currentPlan
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  }
};