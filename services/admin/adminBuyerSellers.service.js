const db = require('../../config/config')

const slugify = (text) => {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '');
};

/*************************************************** */
exports.getAllBuyers = async (req, res) => {
  const connection = await db.getConnection();

  try {
    const query = `
      SELECT u.id as userId, u.username, u.email,u.roles,
      bd.business_name, bd.gst_number, bd.address,bd.city,bd.district,
      bd.state,bd.pincode,bd.verification_status,bd.status
      FROM users u 
      LEFT JOIN buyer_details bd on bd.user_id=u.id
      where u.roles='buyer'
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
// exports.createSellers = async (data) => {
//   const connection = await db.getConnection();

//   try {
//     await connection.beginTransaction();

//     const bcrypt = require('bcrypt');
//     const hashedPassword = await bcrypt.hash(data.password, 10);

//     const [userRes] = await connection.query(
//       `INSERT INTO users 
//       (username, email, phone, password, roles, status, created_at)
//       VALUES (?, ?, ?, ?, ?, ?, NOW())`,
//       [
//         data.username,
//         data.email,
//         data.phone,
//         hashedPassword,
//         'seller',   
//         1
//       ]
//     );

//     const userId = userRes.insertId;

//     await connection.query(
//       `INSERT INTO seller_details 
//       (user_id, business_name, gst_number, contact_person_name, contact_phone, verification_status, status, created_at)
//       VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`,
//       [
//         userId,
//         data.business_name,
//         data.gst_number,
//         data.contact_person_name,
//         data.contact_phone,
//         'pending',
//         1
//       ]
//     );

//     await connection.query(
//       `INSERT INTO addresses
//       (user_id, address_line1, address_line2, city, district, state, pincode, type, is_default, created_at)
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())`,
//       [
//         userId,
//         data.address_line1,
//         data.address_line2 || null,
//         data.city,
//         data.district,
//         data.state,
//         data.pincode,
//         'office',
//         1
//       ]
//     );

//     await connection.commit();

//     return {
//       success: true,
//       message: "Seller created successfully",
//       user_id: userId
//     };

//   } catch (error) {
//     await connection.rollback();
//     console.error("Create Seller Error:", error);

//     return {
//       success: false,
//       message: "Failed to create seller",
//       error: error.message
//     };
//   } finally {
//     connection.release();
//   }
// };

/***************************************** */
exports.getBuyerById = async (userId) => {
  const connection = await db.getConnection();
  
  try {
    const query = `
      SELECT u.id as userId, u.username, u.email,u.phone,u.roles,
      bd.business_name, bd.gst_number,bd.address,bd.city,
      bd.state,bd.district,bd.state,bd.pincode,bd.verification_status,bd.status
      FROM users u 
      LEFT JOIN buyer_details bd on bd.user_id=u.id
      where u.roles='buyer' and u.id = ?
    `;

    const [rows] = await connection.query(query,userId);
    return rows[0]
   
  } catch (err) {
    console.error('Error fetching buyer:', err);

  } finally {
    connection.release(); 
  }
};

