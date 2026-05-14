const unlockService = require('../../services/seller/unlock.service');


exports.unlockContact = async (req, res) => {
  try {
    const sellerId = 2; // later: req.user.id
    const inquiryId = req.params.enquiryId;

    const result = await unlockService.unlockContact(sellerId, inquiryId);

    if (result.error === 'LIMIT_EXCEEDED') {
      return res.status(403).json({
        success: false,
        code: "LIMIT_EXCEEDED",
        message: 'Unlock limit exceeded.<br/> Please upgrade plan.'
      });
    }

    return res.json({
      success: true,
      contact: result.contact
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      message: err.message
    });
  }
};