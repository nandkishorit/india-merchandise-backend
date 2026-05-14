const db = require('../../config/config')


exports.getAdminEnquiry = async () => {

  const query = `
    SELECT 
  i.id,
  i.product_id,
  p.name AS product_name,

  i.buyer_id,
  ub.username AS buyer_name,
  bd.business_name AS buyer_business,

  i.seller_id,
  us.username AS seller_name,
  sd.business_name AS seller_business,

  ub.email,
  ub.phone,

  i.quantity,
  i.status,
  i.created_at,

  (
    SELECT im.message 
    FROM inquiry_messages im 
    WHERE im.inquiry_id = i.id 
    ORDER BY im.created_at DESC 
    LIMIT 1
  ) AS last_message

FROM inquiries i

JOIN products_details p ON i.product_id = p.id

-- buyer user
JOIN users ub ON i.buyer_id = ub.id
LEFT JOIN buyer_details bd ON bd.user_id = ub.id

-- seller user
JOIN users us ON i.seller_id = us.id
LEFT JOIN seller_details sd ON sd.user_id = us.id

ORDER BY i.created_at DESC;
  `;

  const [rows] = await db.query(query);

  return rows;
};
