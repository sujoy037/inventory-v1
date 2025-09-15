const { query } = require('../../db'); // Adjust path based on your project structure

// GET /all-offices
const getAllOffices = async (req, res) => {
  try {
    const sql = `
      SELECT office_cd,office_nm,office_type FROM all_offices ORDER BY office_nm ASC
    `;

    const result = await query(sql);
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error fetching all offices:', err);
    res.status(500).json({ error: 'Failed to fetch office data', details: err.message });
  }
};

module.exports = { getAllOffices };
