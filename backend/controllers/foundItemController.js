const pool = require('../config/db');

exports.create = async (req, res) => {
  try {
    const { item_name, category, description, location, date_found, department, campus, finder_info } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;
    const user_id = req.user.id;

    const [result] = await pool.query(
      `INSERT INTO found_items (user_id, item_name, category, description, location, date_found, department, campus, finder_info, image)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [user_id, item_name, category, description, location, date_found, department, campus, finder_info, image]
    );

    res.status(201).json({ message: 'Found item reported successfully.', id: result.insertId });
  } catch (error) {
    console.error('Create found item error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.getAll = async (req, res) => {
  try {
    const { category, status, search, department } = req.query;
    let query = `SELECT fi.*, u.full_name as reporter_name FROM found_items fi JOIN users u ON fi.user_id = u.id WHERE 1=1`;
    const params = [];

    if (category) { query += ' AND fi.category = ?'; params.push(category); }
    if (status) { query += ' AND fi.status = ?'; params.push(status); }
    if (department) { query += ' AND fi.department = ?'; params.push(department); }
    if (search) { query += ' AND (fi.item_name LIKE ? OR fi.description LIKE ?)'; params.push(`%${search}%`, `%${search}%`); }

    query += ' ORDER BY fi.created_at DESC';

    const [items] = await pool.query(query, params);
    res.json(items);
  } catch (error) {
    console.error('Get found items error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.getById = async (req, res) => {
  try {
    const [items] = await pool.query(
      `SELECT fi.*, u.full_name as reporter_name, u.email as reporter_email
       FROM found_items fi JOIN users u ON fi.user_id = u.id WHERE fi.id = ?`,
      [req.params.id]
    );
    if (items.length === 0) return res.status(404).json({ message: 'Item not found.' });
    res.json(items[0]);
  } catch (error) {
    console.error('Get found item error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.getMyItems = async (req, res) => {
  try {
    const [items] = await pool.query(
      'SELECT * FROM found_items WHERE user_id = ? ORDER BY created_at DESC',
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
    const { item_name, category, description, location, date_found, status } = req.body;
    await pool.query(
      `UPDATE found_items SET item_name=?, category=?, description=?, location=?, date_found=?, status=? WHERE id=? AND user_id=?`,
      [item_name, category, description, location, date_found, status, req.params.id, req.user.id]
    );
    res.json({ message: 'Found item updated.' });
  } catch (error) {
    console.error('Update found item error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.remove = async (req, res) => {
  try {
    await pool.query('DELETE FROM found_items WHERE id = ? AND user_id = ?', [req.params.id, req.user.id]);
    res.json({ message: 'Found item deleted.' });
  } catch (error) {
    console.error('Delete found item error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};
