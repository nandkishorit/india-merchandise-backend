const db = require('../../config/config');

exports.unlockContact = async (sellerId, inquiryId) => {
  console.log('sellerId---', sellerId);
  console.log('inquiryId---', inquiryId);
  const connection = await db.getConnection();
  
  try {
    await connection.beginTransaction();

    // 1. check already unlocked
    const [existing] = await connection.query(
      `SELECT id FROM inquiry_unlocks 
       WHERE inquiry_id = ? AND seller_id = ?`,
      [inquiryId, sellerId]
    );
    console.log('existing-1--', existing);
    if (existing.length === 0) {
       console.log('existing---', existing);
      // 2. get plan
      const [planRows] = await connection.query(
        `SELECT * FROM seller_plans WHERE seller_id = ? FOR UPDATE`,
        [sellerId]
      );

      let plan = planRows[0];
      console.log('plan-----', plan);
      if (!plan) {
        await connection.query(
          `INSERT INTO seller_plans (seller_id) VALUES (?)`,
          [sellerId]
        );
        plan = { unlock_limit: 4, unlock_used: 0 };
      }

      if (plan.unlock_limit !== -1 && plan.unlock_used >= plan.unlock_limit) {
        console.log('Limit--',plan.unlock_limit);
        await connection.rollback();
        return { error: 'LIMIT_EXCEEDED' };
      }

      // insert unlock
      await connection.query(
        `INSERT INTO inquiry_unlocks (inquiry_id, seller_id) VALUES (?, ?)`,
        [inquiryId, sellerId]
      );

      // update usage
      await connection.query(
        `UPDATE seller_plans 
         SET unlock_used = unlock_used + 1 
         WHERE seller_id = ?`,
        [sellerId]
      );
    }

    // 3. get contact (move here ✅)
    const [rows] = await connection.query(`
      SELECT u.phone, u.email
      FROM inquiries i
      JOIN users u ON i.buyer_id = u.id
      WHERE i.id = ? AND i.seller_id = ?
    `, [inquiryId, sellerId]);

    await connection.commit();

    return { success: true, contact: rows[0] };

  } catch (err) {
    await connection.rollback();
    throw err;

  } finally {
    connection.release();
  }
};