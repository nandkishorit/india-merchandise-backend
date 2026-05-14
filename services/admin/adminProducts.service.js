const db = require('../../config/config')

const slugify = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '');
};

exports.getAllProducts = async (filters) => {
  const connection = await db.getConnection();

  try {
    const { page = 1, limit = 10, category_id, search } = filters;

    const offset = (page - 1) * limit;

    let query = `
      SELECT 
          p.id AS product_id,
          p.seller_id,
          p.name,
          p.brand,
          p.verification_status,
          sd.business_name,
          sd.business_type,
          (SELECT pi.image_url 
           FROM product_images pi 
           WHERE pi.product_id = p.id 
           LIMIT 1) AS main_image,

          c.name AS category_name,

          MIN(pv.price) AS min_price,
          MAX(pv.price) AS max_price,

          CASE 
              WHEN SUM(pv.stock) > 0 THEN 'In Stock'
              ELSE 'Out of Stock'
          END AS stock_status,

          GROUP_CONCAT(DISTINCT av_color.value) AS colors,
          GROUP_CONCAT(DISTINCT av_size.value) AS sizes

      FROM products_details p
      LEFT JOIN product_category pc ON pc.product_id = p.id
      LEFT JOIN categories c ON c.id = pc.category_id
      LEFT JOIN product_variants pv ON pv.product_id = p.id
      LEFT JOIN variant_attributes va_color ON va_color.variant_id = pv.id
      LEFT JOIN attributes a_color ON a_color.id = va_color.attribute_id AND a_color.name = 'color'
      LEFT JOIN attribute_values av_color ON av_color.id = va_color.attribute_value_id
      LEFT JOIN variant_attributes va_size ON va_size.variant_id = pv.id
      LEFT JOIN attributes a_size ON a_size.id = va_size.attribute_id AND a_size.name = 'size'
      LEFT JOIN attribute_values av_size ON av_size.id = va_size.attribute_value_id
      LEFT JOIN seller_details sd ON sd.id = p.seller_id
      WHERE p.status = 1
    `;

    let params = [];

    // Category Filter
    if (category_id) {
      query += ` AND pc.category_id = ?`;
      params.push(category_id);
    }

    // Search Filter
    if (search) {
      query += ` AND p.name LIKE ?`;
      params.push(`%${search}%`);
    }

    query += `
      GROUP BY p.id
      ORDER BY p.id DESC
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

exports.bulkUpdateProductStatus = async (ids, status) => {
  const connection = await db.getConnection();

  try {
    const query = `
      UPDATE products_details
      SET verification_status = ?, updated_at = NOW()
      WHERE id IN (?)
    `;

    const [result] = await connection.query(query, [status, ids]);

    return {
      affectedRows: result.affectedRows
    };

  } catch (err) {
    console.error('Bulk update error:', err);
    throw err;
  } finally {
    connection.release();
  }
};

