const db = require('../../config/config')


exports.createEnquiry = async ({ product_id, quantity, message, buyer_id }) => {
  // 1. Get product → to fetch seller_id
  const [productRows] = await db.query(
    'SELECT id, seller_id FROM products_details WHERE id = ?',
    [product_id]
  );

  if (productRows.length === 0) {
    throw new Error('Product not found');
  }

  const product = productRows[0];
  const seller_id = product.seller_id;

  // 2. Insert into inquiries table
  const [inquiryResult] = await db.query(
    `INSERT INTO inquiries (product_id, buyer_id, seller_id, quantity, status)
     VALUES (?, ?, ?, ?, 'pending')`,
    [product_id, buyer_id, seller_id, quantity || null]
  );

  const inquiry_id = inquiryResult.insertId;

  // 3. Insert first message
  await db.query(
    `INSERT INTO inquiry_messages (inquiry_id, sender_id, message)
     VALUES (?, ?, ?)`,
    [inquiry_id, buyer_id, message]
  );

  return {
    inquiry_id,
    product_id,
    seller_id
  };
};
