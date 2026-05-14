const db = require('../../config/config')

const slugify = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '');
};

exports.getCategories = async (req, res) => {
  const connection = await db.getConnection();

  try {
    const query = `
      SELECT *FROM categories 
      WHERE parent_id IS NULL AND status = 1 
      ORDER BY name ASC
    `;

    const [rows] = await connection.query(query);
    return rows
   
  } catch (err) {
    console.error('Error fetching categories:', err);

  } finally {
    connection.release(); 
  }
};

exports.createCategory = async (data) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const [result] = await connection.query(
      `INSERT INTO categories 
        (name, parent_id, level, slug, is_leaf, created_at)
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [
        data.name,
        data.parent_id || null,   
        data.level || 1,
        data.slug,
        data.is_leaf ?? 1,       
       
      ]
    );

    await connection.commit();

    return {
      success: true,
      message: "Category created successfully",
      category_id: result.insertId
    };

  } catch (error) {
    await connection.rollback();
    console.error("Create Category Error:", error);

    return {
      success: false,
      message: "Failed to create category",
      error: error.message
    };
  } finally {
    connection.release();
  }
};

exports.createSubCategory = async (data) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    let level = 2;
    let is_leaf = 0;

    if (data.parent_id) {
      level = 2;
      is_leaf = 1;
      
      await connection.query(
        `UPDATE categories SET is_leaf = 0 WHERE id = ?`,
        [data.parent_id]
      );
    }

    const slug = slugify(data.name);
    const [result] = await connection.query(
      `INSERT INTO categories 
       (name, parent_id, level, slug, is_leaf, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.name,
        data.parent_id || null,
        2,
        slug,
        is_leaf,
        1
      ]
    );

    await connection.commit();
    return result.insertId;

  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
};

exports.getSubCategories = async (parentId) => {

  const connection = await db.getConnection();
  try {
    const query = `
      SELECT 
      c.id,
      c.name AS subcategory_name,
      c.parent_id,
      p.name AS category_name,   
      c.level,
      c.slug,
      c.is_leaf,
      c.status,
      c.created_at

      FROM categories c
      JOIN categories p 
        ON c.parent_id = p.id   

      WHERE c.parent_id IS NOT NULL 
        AND c.status = 1

      ORDER BY p.name ASC, c.name ASC;
    `;

    const [rows] = await connection.query(query);
    return rows;

  } catch (err) {
    throw err;
  } finally {
    connection.release();
  }
};


exports.getSubProductType = async () => {

  const connection = await db.getConnection();
  try {
    const query = `
      SELECT 
        c1.name AS category_name,
        c2.name AS subcategory_name,
        c3.name AS product_type_name,
        c3.slug
        
        FROM categories c1

        INNER JOIN categories c2 
          ON c2.parent_id = c1.id

        INNER JOIN categories c3 
          ON c3.parent_id = c2.id

        WHERE c1.level = 1
          AND c1.status = 1

        ORDER BY c1.name, c2.name, c3.name;
      `;

    const [rows] = await connection.query(query);
    return rows;

  } catch (err) {
    throw err;
  } finally {
    connection.release();
  }
};

exports.createProductType = async (data) => {
  const connection = await db.getConnection();

  try {
    await connection.beginTransaction();

    const level = 3;      
    const is_leaf = 1;    

    await connection.query(
      `UPDATE categories SET is_leaf = 0 WHERE id = ?`,
      [data.parent_id]
    );
    
    const slug = slugify(data.name);

    const [result] = await connection.query(
      `INSERT INTO categories 
       (name, parent_id, level, slug, is_leaf, status)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.name,
        data.parent_id,   
        level,            
        slug,
        is_leaf,
        1
      ]
    );

    await connection.commit();

    return result.insertId;

  } catch (err) {
    await connection.rollback();
    throw err;
  } finally {
    connection.release();
  }
};


