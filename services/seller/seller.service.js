const db = require('../../config/config')


exports.createProducts = async (data) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    // 1. Insert Product
    const [productRes] = await connection.query(
      `INSERT INTO products_details (name, brand, description, seller_id, status)
       VALUES (?, ?, ?, ?, ?)`,
      [
        data.product.name,
        data.product.brand,
        data.product.description,
        data.product.seller_id,
        data.product.status
      ]
    );

    const productId = productRes.insertId;

    // 2. Insert product_category
    for (const cat of data.categories) {
      await connection.query(
        `INSERT INTO product_category (product_id, category_id)
         VALUES (?, ?)`,
        [productId, cat.category_id]
      );
    }

    // 3. Insert product_images
    for (const img of data.product_images) {
      await connection.query(
        `INSERT INTO product_images (product_id, image_url, is_primary, sort_order)
         VALUES (?, ?, ?, ?)`,
        [productId, img.image_url, img.is_primary, img.sort_order]
      );
    }

    // 4. Variants loop
    for (const variant of data.variants) {

      const [variantRes] = await connection.query(
        `INSERT INTO product_variants (product_id, sku, price, stock)
         VALUES (?, ?, ?, ?)`,
        [productId, variant.sku, variant.price, variant.stock]
      );

      const variantId = variantRes.insertId;

      // 5. Variant Images
      if (variant.variant_images) {
        for (const vImg of variant.variant_images) {
          await connection.query(
            `INSERT INTO variant_images (variant_id, image_url, is_primary)
             VALUES (?, ?, ?)`,
            [variantId, vImg.image_url, vImg.is_primary]
          );
        }
      }

      // 6. Attributes handling
      if (variant.attributes) {
        for (const [attrName, attrValue] of Object.entries(variant.attributes)) {

          // a. Find or Insert Attribute
          let [attr] = await connection.query(
            `SELECT id FROM attributes WHERE name = ?`,
            [attrName]
          );

          let attributeId;
          if (attr.length === 0) {
            const [newAttr] = await connection.query(
              `INSERT INTO attributes (name) VALUES (?)`,
              [attrName]
            );
            attributeId = newAttr.insertId;
          } else {
            attributeId = attr[0].id;
          }

          // b. Find or Insert Attribute Value
          let [val] = await connection.query(
            `SELECT id FROM attribute_values WHERE attribute_id = ? AND value = ?`,
            [attributeId, attrValue]
          );

          let valueId;
          if (val.length === 0) {
            const [newVal] = await connection.query(
              `INSERT INTO attribute_values (attribute_id, value)
               VALUES (?, ?)`,
              [attributeId, attrValue]
            );
            valueId = newVal.insertId;
          } else {
            valueId = val[0].id;
          }

          // c. Insert variant_attributes mapping
          await connection.query(
            `INSERT INTO variant_attributes (variant_id, attribute_id, attribute_value_id)
             VALUES (?, ?, ?)`,
            [variantId, attributeId, valueId]
          );
        }
      }
    }

    // ✅ COMMIT (All success)
    await connection.commit();

    return { message: "Product created successfully" };

  } catch (error) {

    // ❌ ROLLBACK (ANY failure)
    await connection.rollback();

    throw error;

  } finally {
    connection.release();
  }
};

exports.getProducts = async (filters) => {
  const connection = await db.getConnection();

  try {
    const { page = 1, limit = 10, category_id, search } = filters;

    const offset = (page - 1) * limit;

    let query = `
      SELECT 
          p.id AS product_id,
          p.name,
          p.brand,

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

exports.deleteProducts = async (req, res) => {
  const productId = req;
  console.log('productId+++++++', productId);
  const connection = await db.getConnection();
  
  try {
    await connection.beginTransaction();

    // 1. Variant attributes
    await connection.query(`
      DELETE va FROM variant_attributes va
      JOIN product_variants pv ON va.variant_id = pv.id
      WHERE pv.product_id = ?
    `, [productId]);

    // 2. Variant images
    await connection.query(`
      DELETE vi FROM variant_images vi
      JOIN product_variants pv ON vi.variant_id = pv.id
      WHERE pv.product_id = ?
    `, [productId]);

    // 3. Variants
    await connection.query(`
      DELETE FROM product_variants WHERE product_id = ?
    `, [productId]);

    // 4. Product images
    await connection.query(`
      DELETE FROM product_images WHERE product_id = ?
    `, [productId]);

    // 5. Product category
    await connection.query(`
      DELETE FROM product_category WHERE product_id = ?
    `, [productId]);

    // 6. Finally product
    await connection.query(`
      DELETE FROM products_details WHERE id = ?
    `, [productId]);

    await connection.commit();

    res.json({
      success: true,
      message: "Product deleted successfully"
    });

  } catch (error) {
    await connection.rollback();

  } finally {
    connection.release();
  }
};

exports.getSubCatOnSelectCategory = async (parentId) => {
  console.log('parentId+++++', parentId);
  const connection = await db.getConnection();
  console.log();
  try {
    const query = `
      SELECT id, name 
      FROM categories 
      WHERE parent_id = ? AND status = 1
      ORDER BY name ASC
    `;

    const [rows] = await connection.query(query, [parentId]);
    return rows
   
  } catch (err) {
    console.error('Error fetching categories:', err);

  } finally {
    connection.release(); 
  }
};

exports.getProductType = async (parentId) => {
  console.log('parentId+++++', parentId);
  const connection = await db.getConnection();
  
  try {
    const query = `
      SELECT *FROM categories
      WHERE parent_id = ? AND status = 1
      ORDER BY name ASC
    `;

    const [rows] = await connection.query(query, [parentId]);
    return rows
   
  } catch (err) {
    console.error('Error fetching categories:', err);

  } finally {
    connection.release(); 
  }
};


/*************************************************** */
exports.getSellers = async (req, res) => {
  const connection = await db.getConnection();

  try {
    const query = `
      SELECT u.id as userId, u.username, u.email,u.roles,
      sd.business_name, sd.gst_number,sd.verification_status,sd.status,
      ad.address_line1,ad.address_line2, ad.city, ad.state,ad.district,ad.state,ad.pincode
      FROM users u 
      LEFT JOIN seller_details sd on sd.user_id=u.id
      LEFT JOIN addresses ad on ad.user_id = u.id
      where u.roles='seller'
    `;

    const [rows] = await connection.query(query);
    return rows
   
  } catch (err) {
    console.error('Error fetching categories:', err);

  } finally {
    connection.release(); 
  }
};

/*************************************** */
exports.createSellers = async (data) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const bcrypt = require('bcrypt');
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const [userRes] = await connection.query(
      `INSERT INTO users 
      (username, email, phone, password, roles, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, NOW())`,
      [
        data.username,
        data.email,
        data.phone,
        hashedPassword,
        'seller',   
        1
      ]
    );

    const userId = userRes.insertId;

    await connection.query(
      `INSERT INTO seller_details 
      (user_id, business_name, gst_number, contact_person_name, contact_phone, verification_status, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        userId,
        data.business_name,
        data.gst_number,
        data.contact_person_name,
        data.contact_phone,
        'pending',
        1
      ]
    );

    await connection.query(
      `INSERT INTO addresses
      (user_id, address_line1, address_line2, city, district, state, pincode, type, is_default, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
      [
        userId,
        data.address_line1,
        data.address_line2 || null,
        data.city,
        data.district,
        data.state,
        data.pincode,
        'office',
        1
      ]
    );

    await connection.commit();

    return {
      success: true,
      message: "Seller created successfully",
      user_id: userId
    };

  } catch (error) {
    await connection.rollback();
    console.error("Create Seller Error:", error);

    return {
      success: false,
      message: "Failed to create seller",
      error: error.message
    };
  } finally {
    connection.release();
  }
};

/***************************************** */
exports.getSellerById = async (userId) => {
  const connection = await db.getConnection();
  
  try {
    const query = `
      SELECT u.id as userId, u.username, u.email,u.roles,
      sd.business_name,sd.business_type, sd.gst_number,sd.contact_person_name,sd.contact_phone,sd.verification_status,sd.status,
      ad.address_line1,ad.address_line2, ad.city,ad.state,ad.district,ad.state,ad.pincode
      FROM users u 
      LEFT JOIN seller_details sd on sd.user_id=u.id
      LEFT JOIN addresses ad on ad.user_id = u.id
      where u.roles='seller' and u.id = ?
    `;

    const [rows] = await connection.query(query,userId);
    return rows[0]
   
  } catch (err) {
    console.error('Error fetching categories:', err);

  } finally {
    connection.release(); 
  }
};

exports.getProductById = async (productId) => {
  const connection = await db.getConnection();
  try {
    let query = `
      SELECT 
          p.id AS product_id,
          p.name,
          p.brand,
          p.description,

          (SELECT pi.image_url 
           FROM product_images pi 
           WHERE pi.product_id = p.id 
           LIMIT 1) AS main_image,

          MIN(pv.price) AS min_price,
          MAX(pv.price) AS max_price,
          pv.stock,
          
          CASE 
              WHEN SUM(pv.stock) > 0 THEN 'In Stock'
              ELSE 'Out of Stock'
          END AS stock_status,

          GROUP_CONCAT(DISTINCT av_color.value) AS colors,
          GROUP_CONCAT(DISTINCT av_size.value) AS sizes

      FROM products_details p
      LEFT JOIN product_category pc ON pc.product_id = p.id
      
      LEFT JOIN product_variants pv ON pv.product_id = p.id
      LEFT JOIN variant_attributes va_color ON va_color.variant_id = pv.id
      LEFT JOIN attributes a_color ON a_color.id = va_color.attribute_id AND a_color.name = 'color'
      LEFT JOIN attribute_values av_color ON av_color.id = va_color.attribute_value_id
      LEFT JOIN variant_attributes va_size ON va_size.variant_id = pv.id
      LEFT JOIN attributes a_size ON a_size.id = va_size.attribute_id AND a_size.name = 'size'
      LEFT JOIN attribute_values av_size ON av_size.id = va_size.attribute_value_id
      WHERE p.status = 1 and p.id = ?
    `;

    let params = [];

    query += `
      GROUP BY p.id
      ORDER BY p.id DESC`;

    const [rows] = await connection.query(query, productId);
    return rows[0];

  } catch (err) {
    throw err;
  } finally {
    connection.release();
  }
};

exports.updateStatusById = async (userId, approvalStatus) => {
  const connection = await db.getConnection();

  try {
    const query = `
      UPDATE seller_details 
      SET verification_status = ?, updated_at = NOW()
      WHERE user_id = ?
    `;

    const [result] = await connection.query(query, [approvalStatus, userId]);

    return {
      affectedRows: result.affectedRows
    };

  } catch (err) {
    console.error('Error updating seller status:', err);
    throw err;
  } finally {
    connection.release();
  }
};

exports.getSellerInquiries = async (sellerId) => {
 
  const query = `
    SELECT 
      i.id,
      i.product_id,
      p.name AS product_name,
      i.buyer_id,
      u.username AS buyer_name,
      bd.business_name,
       
      CASE 
        WHEN iu.id IS NOT NULL THEN u.phone
        ELSE '**********'
      END AS phone,
      
      
      CASE 
        WHEN iu.id IS NOT NULL THEN u.email
        ELSE 'hidden@email.com'
      END AS email,
      
    
      CASE 
        WHEN iu.id IS NOT NULL THEN 1
        ELSE 0
      END AS is_unlocked,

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
    JOIN users u ON i.buyer_id = u.id
    LEFT JOIN buyer_details bd ON bd.user_id = u.id

    
    LEFT JOIN inquiry_unlocks iu 
      ON iu.inquiry_id = i.id 
      AND iu.seller_id = ?

    WHERE i.seller_id = ?
    ORDER BY i.created_at DESC
  `;

  const [rows] = await db.query(query, [sellerId,sellerId]);
  return rows;
};


exports.getBuyerInquiriesOnSeller = async (inquiryId) => {
  
  const query = `
    SELECT 
      i.id,
      i.product_id,
      p.name AS product_name,
      i.buyer_id,
      u.username AS buyer_name,
      bd.business_name,
      u.email,
      u.phone,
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
    JOIN users u ON i.buyer_id = u.id
    LEFT JOIN buyer_details bd ON bd.user_id = u.id
    WHERE i.id = ?
    ORDER BY i.created_at DESC
  `;

  const [rows] = await db.query(query, [inquiryId]);

  return rows[0];
};


