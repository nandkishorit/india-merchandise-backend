const db = require('../../config/config')

const slugify = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '');
};

exports.getAllSubscriptionPlan = async (filters) => {
  const connection = await db.getConnection();

  try {
    const { page = 1, limit = 10, search } = filters;
    const offset = (page - 1) * limit;

    let query = `
      SELECT 
        id,
        name,
        price,
        unlock_limit,
        validity_days,
        contact_access,
        lead_delay_minutes,
        priority_listing,
        chat_enabled,
        features,
        status,
        created_at
      FROM plans
      WHERE 1 = 1
    `;

    let params = [];

   
    if (search) {
      query += ` AND name LIKE ?`;
      params.push(`%${search}%`);
    }

    query += ` AND status = 1`;

    query += `
      ORDER BY price ASC
      LIMIT ? OFFSET ?
    `;

    params.push(parseInt(limit), parseInt(offset));

    const [rows] = await connection.query(query, params);

    return rows;

  } catch (err) {
    throw err;
  } finally {
    connection.release();
  }
};

exports.updateProductStatus = async (id, status) => {
  const connection = await db.getConnection();
  try {
    const query = `
      UPDATE products_details 
      SET verification_status = ?, updated_at = NOW()
      WHERE id = ?
    `;

    const [result] = await connection.query(query, [status, id]);
    return result.affectedRows;

  } finally {
    connection.release();
  }
};


