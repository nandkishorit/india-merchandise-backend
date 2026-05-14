const db = require('../../config/config');
const razorpay  = require('../../config/razorpay');
const crypto = require('crypto');

exports.createOrder = async (payload) => {

  const connection = await db.getConnection();
  try {
    
    const { plan_id } = payload;
    const [plans] = await connection.query(
      `SELECT * FROM plans WHERE id = ?`,
      [plan_id]
    );

    if (!plans.length) {
      throw new Error('Plan not found');
    }

    const plan = plans[0];

    const options = {
      amount: plan.price * 100,
      currency: 'INR',
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(options);
    
    return {
      order,
      plan
    };

  } finally {
    connection.release();
  }
};

exports.verifyPayment = async (payload) => {
  console.log('payload----------', payload);
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      plan_id,
      seller_id
    } = payload;

    const generated_signature = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(
        razorpay_order_id + "|" + razorpay_payment_id
      )
      .digest('hex');
    console.log('generatedSign--------------', generated_signature);
    if (generated_signature !== razorpay_signature) {
      throw new Error('Payment verification failed');
    }
   
    const [plans] = await connection.query(
      `
      SELECT 
        id,
        name,
        unlock_limit,
        validity_days
      FROM plans
      WHERE id = ?
      `,
      [plan_id]
    );

    if (!plans.length) {
      throw new Error('Plan not found');
    }

    const plan = plans[0];

   await connection.query(
      `
      UPDATE seller_subscriptions
      SET status = 'expired'
      WHERE seller_id = ?
      AND status = 'active'
      `,
      [seller_id]
    );

    // =========================================
    // 🔥 CREATE NEW SUBSCRIPTION
    // =========================================

    const [subscriptionResult] = await connection.query(
      `
      INSERT INTO seller_subscriptions
      (
        seller_id,
        plan_id,
        start_date,
        end_date,
        unlock_used,
        unlock_limit,
        status,
        payment_status,
        payment_id,
        created_at
      )
      VALUES
      (
        ?,
        ?,
        NOW(),
        DATE_ADD(NOW(), INTERVAL ? DAY),
        0,
        ?,
        'active',
        'paid',
        ?,
        NOW()
      )
      `,
      [
        seller_id,
        plan.id,
        plan.validity_days,
        plan.unlock_limit,
        razorpay_payment_id
      ]
    );

    // =========================================
    // 🔥 COMMIT TRANSACTION
    // =========================================

    await connection.commit();

    return {
      subscription_id: subscriptionResult.insertId,
      plan_name: plan.name,
      unlock_limit: plan.unlock_limit,
      message: 'Plan upgraded successfully'
    };

  } catch (err) {

    // =========================================
    // 🔥 ROLLBACK
    // =========================================

    await connection.rollback();

    throw err;

  } finally {

    connection.release();

  }
};

exports.currentPlan = async (sellerId) => {
  const connection = await db.getConnection();
  try {  
    const [subscriptions] = await connection.query(
      `
      SELECT 
        ss.id AS subscription_id,
        p.name AS plan_name,
        p.price,
        p.unlock_limit, 
        ss.start_date,
        ss.end_date,
        ss.status
      FROM seller_subscriptions ss  
      JOIN plans p ON ss.plan_id = p.id  
      WHERE ss.seller_id = ?
      AND ss.status = 'active'
      ORDER BY ss.created_at DESC
      LIMIT 1
      `,
      [sellerId]
    );
    if (!subscriptions.length) {
      return null;
    }
    return subscriptions[0];
  } finally {
    connection.release();
  } 
};

