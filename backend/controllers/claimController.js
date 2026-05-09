const pool = require('../config/db');
const { sendMail, getClaimApprovedTemplate, getClaimRejectedTemplate } = require('../services/emailService');

exports.create = async (req, res) => {
  try {
    const { lost_item_id, found_item_id, description } = req.body;
    const claimant_id = req.user.id;

    const [result] = await pool.query(
      'INSERT INTO claims (lost_item_id, found_item_id, claimant_id, description) VALUES (?, ?, ?, ?)',
      [lost_item_id || null, found_item_id || null, claimant_id, description]
    );

    res.status(201).json({ message: 'Claim submitted successfully.', id: result.insertId });
  } catch (error) {
    console.error('Create claim error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const [claims] = await pool.query(`
      SELECT c.*, u.full_name as claimant_name, u.email as claimant_email,
             li.item_name as lost_item_name, fi.item_name as found_item_name
      FROM claims c
      JOIN users u ON c.claimant_id = u.id
      LEFT JOIN lost_items li ON c.lost_item_id = li.id
      LEFT JOIN found_items fi ON c.found_item_id = fi.id
      ORDER BY c.created_at DESC
    `);
    res.json(claims);
  } catch (error) {
    console.error('Get claims error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.getMyClaims = async (req, res) => {
  try {
    const [claims] = await pool.query(`
      SELECT c.*, li.item_name as lost_item_name, fi.item_name as found_item_name
      FROM claims c
      LEFT JOIN lost_items li ON c.lost_item_id = li.id
      LEFT JOIN found_items fi ON c.found_item_id = fi.id
      WHERE c.claimant_id = ?
      ORDER BY c.created_at DESC
    `, [req.user.id]);
    res.json(claims);
  } catch (error) {
    console.error('Get my claims error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.approve = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [claims] = await connection.query(
      `SELECT c.*, u.full_name, u.email, li.item_name as lost_item_name, fi.item_name as found_item_name
       FROM claims c JOIN users u ON c.claimant_id = u.id
       LEFT JOIN lost_items li ON c.lost_item_id = li.id
       LEFT JOIN found_items fi ON c.found_item_id = fi.id
       WHERE c.id = ?`,
      [req.params.id]
    );

    if (claims.length === 0) {
      await connection.rollback();
      return res.status(404).json({ message: 'Claim not found.' });
    }

    const claim = claims[0];
    const itemName = claim.lost_item_name || claim.found_item_name;

    await connection.query('UPDATE claims SET status = ? WHERE id = ?', ['approved', req.params.id]);

    if (claim.lost_item_id) {
      await connection.query('UPDATE lost_items SET status = ? WHERE id = ?', ['claimed', claim.lost_item_id]);
    }
    if (claim.found_item_id) {
      await connection.query('UPDATE found_items SET status = ? WHERE id = ?', ['claimed', claim.found_item_id]);
    }

    await connection.query(
      'INSERT INTO notifications (user_id, title, message) VALUES (?, ?, ?)',
      [claim.claimant_id, 'Claim Approved', `Your claim for "${itemName}" has been approved!`]
    );

    const emailHtml = getClaimApprovedTemplate(claim.full_name, itemName, 'Campus Lost & Found Office');
    const emailResult = await sendMail(claim.email, `Claim Approved - ${itemName}`, emailHtml);

    await connection.query(
      'INSERT INTO email_logs (recipient_email, subject, status) VALUES (?, ?, ?)',
      [claim.email, `Claim Approved - ${itemName}`, emailResult.success ? 'sent' : 'failed']
    );

    await connection.commit();
    res.json({ message: 'Claim approved successfully.', emailSent: emailResult.success });
  } catch (error) {
    await connection.rollback();
    console.error('Approve claim error:', error);
    res.status(500).json({ message: 'Server error during approval.' });
  } finally {
    connection.release();
  }
};

exports.reject = async (req, res) => {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const { reason } = req.body;

    const [claims] = await connection.query(
      `SELECT c.*, u.full_name, u.email, li.item_name as lost_item_name, fi.item_name as found_item_name
       FROM claims c JOIN users u ON c.claimant_id = u.id
       LEFT JOIN lost_items li ON c.lost_item_id = li.id
       LEFT JOIN found_items fi ON c.found_item_id = fi.id
       WHERE c.id = ?`,
      [req.params.id]
    );

    if (claims.length === 0) {
      await connection.rollback();
      return res.status(404).json({ message: 'Claim not found.' });
    }

    const claim = claims[0];
    const itemName = claim.lost_item_name || claim.found_item_name;

    await connection.query('UPDATE claims SET status = ? WHERE id = ?', ['rejected', req.params.id]);

    await connection.query(
      'INSERT INTO notifications (user_id, title, message) VALUES (?, ?, ?)',
      [claim.claimant_id, 'Claim Rejected', `Your claim for "${itemName}" has been rejected. Reason: ${reason || 'Not specified'}`]
    );

    const emailHtml = getClaimRejectedTemplate(claim.full_name, itemName, reason);
    const emailResult = await sendMail(claim.email, `Claim Rejected - ${itemName}`, emailHtml);

    await connection.query(
      'INSERT INTO email_logs (recipient_email, subject, status) VALUES (?, ?, ?)',
      [claim.email, `Claim Rejected - ${itemName}`, emailResult.success ? 'sent' : 'failed']
    );

    await connection.commit();
    res.json({ message: 'Claim rejected.', emailSent: emailResult.success });
  } catch (error) {
    await connection.rollback();
    console.error('Reject claim error:', error);
    res.status(500).json({ message: 'Server error during rejection.' });
  } finally {
    connection.release();
  }
};
