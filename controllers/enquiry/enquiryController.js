const enquiryService = require('../../services/enquiry/enquiry.service');

exports.createEnquiry = async (req, res) => {
  try {
    
    // if (req.user.role !== 'buyer') {
    //   return res.status(403).json({ success: false, message: 'Only buyers can send inquiry' });
    // }

    const { product_id, quantity, message,buyer_id} = req.body;
    
    if (!product_id || !message) {
      return res.status(400).json({ success: false, message: 'product_id and message are required' });
    }

    const result = await enquiryService.createEnquiry({
      product_id,
      quantity,
      message,
      buyer_id
    });

    res.json({ success: true, message: 'Inquiry sent successfully', data: result });

  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};