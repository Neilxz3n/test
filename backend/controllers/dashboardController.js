const pool = require('../config/db');

exports.getStats = async (req, res) => {
  try {
    const [lostCount] = await pool.query('SELECT COUNT(*) as count FROM lost_items');
    const [foundCount] = await pool.query('SELECT COUNT(*) as count FROM found_items');
    const [claimedCount] = await pool.query("SELECT COUNT(*) as count FROM claims WHERE status = 'approved'");
    const [pendingCount] = await pool.query("SELECT COUNT(*) as count FROM claims WHERE status = 'pending'");
    const [usersCount] = await pool.query('SELECT COUNT(*) as count FROM users');

    res.json({
      totalLost: lostCount[0].count,
      totalFound: foundCount[0].count,
      totalClaimed: claimedCount[0].count,
      pendingClaims: pendingCount[0].count,
      totalUsers: usersCount[0].count
    });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};

exports.getRecentActivity = async (req, res) => {
  try {
    const [lostItems] = await pool.query(
      `SELECT 'lost' as type, item_name, created_at FROM lost_items ORDER BY created_at DESC LIMIT 5`
    );
    const [foundItems] = await pool.query(
      `SELECT 'found' as type, item_name, created_at FROM found_items ORDER BY created_at DESC LIMIT 5`
    );
    const [recentClaims] = await pool.query(
      `SELECT 'claim' as type, c.status, c.created_at, COALESCE(li.item_name, fi.item_name) as item_name
       FROM claims c
       LEFT JOIN lost_items li ON c.lost_item_id = li.id
       LEFT JOIN found_items fi ON c.found_item_id = fi.id
       ORDER BY c.created_at DESC LIMIT 5`
    );

    const activities = [...lostItems, ...foundItems, ...recentClaims]
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 10);

    res.json(activities);
  } catch (error) {
    console.error('Recent activity error:', error);
    res.status(500).json({ message: 'Server error.' });
  }
};
