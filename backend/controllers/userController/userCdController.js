const { query } = require('../../db'); // Ensure this imports the query function correctly

const getUsrCd = async (req, res) => {
    const { charge_cd } = req.query;  // Extract the charge_cd query parameter

    // Start with a base query to fetch from the usr_cd table
    let sqlQuery = 'SELECT * FROM usr_cd WHERE 1=1';  
    const values = [];

    // If charge_cd is provided, add it to the query
    if (charge_cd) {
        sqlQuery += ' AND charge_cd = $' + (values.length + 1);
        values.push(charge_cd);
    }

    try {
        console.log('Constructed SQL Query:', sqlQuery);
        console.log('Query Values:', values);

        const result = await query(sqlQuery, values);

        // Return the fetched users as a JSON response
        res.status(200).json(result.rows);
    } catch (err) {
        console.error('Error fetching user data:', err.message);
        res.status(500).json({ error: 'Failed to fetch user data', details: err.message });
    }
};


const getPostingsByUsrCd = async (req, res) => {
  const { usr_cd } = req.query;

  if (!usr_cd) {
    return res.status(400).json({ error: 'usr_cd is required' });
  }

  const sql = `
    SELECT posting_cd
    FROM postings
    WHERE usr_cd = $1
  `;

  try {
    const result = await query(sql, [usr_cd]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'No postings found for this user' });
    }

    res.status(200).json(result.rows); // returns [{ posting_cd: "..." }, ...]
  } catch (err) {
    console.error('Error fetching postings:', err.message);
    res.status(500).json({ error: 'Failed to fetch postings', details: err.message });
  }
};

// Get users by partial or full user name (for autocomplete/search)
// Controller: Get users by partial/full user name (for autocomplete/search)
const getUsersByName = async (req, res) => {
  const { name } = req.query;

  if (!name) {
    return res.status(400).json({ error: 'Name query parameter is required' });
  }

  try {
    const sql = `
      SELECT usr_cd, usr_nm AS name_of_user, hrms_code AS hrms_id_of_user
      FROM usr_cd
      WHERE usr_nm ILIKE $1
      LIMIT 10
    `;

    // Use ILIKE for case-insensitive partial matching
    const result = await query(sql, [`%${name}%`]);

    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error fetching users by name:', err.message);
    res.status(500).json({ error: 'Failed to fetch users', details: err.message });
  }
};




module.exports = { getUsrCd ,getPostingsByUsrCd,getUsersByName};
