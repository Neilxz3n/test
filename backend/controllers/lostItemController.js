const pool = require('../config/db');

exports.create = async (req, res) => {
  try {
    const { item_name, category, description, location, date_lost, department, campus, contact_info } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;
    const user_id = req.user.id;

    const [result] = await pool.query(
      `INSERT INTO lost_items (user_id, item_name, category, description, location, date_lost, department, campus, contact_info, image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [user_id, item_name, category, description, location, date_lost, department, campus, contact_info, image]
    );

    res.status(201).json({ message: 'Lost item reported successfully.', id: result.insertId });
  } catch (error) {
    console.error('Create lost item error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const { category, status, search, department } = req.query;
    let query = `SELECT li.*, u.full_name as reporter_name FROM lost_items li JOIN users u ON li.user_id = u.id WHERE 1=1`;
    const params = [];

    if (category) { query += ' AND li.category = ?'; params.push(category); }
    if (status) { query += ' AND li.status = ?'; params.push(status); }
    if (department) { query += ' AND li.department = ?'; params.push(department); }
    if (search) { query += ' AND (li.item_name LIKE ? OR li.description LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }

    query += ' ORDER BY li.created_at DESC';

    const [items] = await pool.query(query, params);
    res.json(items);
  } catch (error) {
    console.error('Get lost items error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [items] = await pool.query(
      `SELECT li.*, u.full_name as reporter_name, u.email as reporter_email
       FROM lost_items li JOIN users u ON li.user_id = u.id WHERE li.id = ?`,
      [req.params.id]
    );
    if (items.length === 0) return res.status(404).json({ message: 'Item not found.' });
    res.json(items[0]);
  } catch (error) {
    console.error('Get lost item error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.getMyItems = async (req, res) => {
  try {
    const [items] = await pool.query(
      'SELECT * FROM lost_items WHERE user_id = ? ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(items);
  } catch (error) {
    console.error('Get my items error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.update = async (req, res) => {
  try {
    const { item_name, category, description, location, date_lost, status } = req.body;
    await pool.query(
      `UPDATE lost_items SET item_name=?, category=?, description=?, location=?, date_lost=?, status=? WHERE id=? AND user_id=?`,
      [item_name, category, description, location, date_lost, status, req.params.id, req.user.id]
    );
    res.json({ message: 'Lost item updated.' });
  } catch (error) {
    console.error('Update lost item error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM lost_items WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    res.json({ message: 'Lost item deleted.' });
  } catch (error) {
    console.error('Delete lost item error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};
