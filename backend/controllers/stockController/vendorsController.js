// const { query } = require('../../db'); // Use your custom query function

// // Create a new vendor
// const createVendor = async (req, res) => {
//   const { name, contact_email, phone_number } = req.body;

//   try {
//     const result = await query(
//       'INSERT INTO vendors (name, contact_email, phone_number) VALUES ($1, $2, $3) RETURNING *',
//       [name, contact_email, phone_number]
//     );
//     res.status(201).json(result.rows[0]);
//   } catch (err) {
//     if (err.code === '23505') {
//       // Unique constraint violation
//       res.status(400).json({ error: 'Vendor with this name already exists.' });
//     } else {
//       console.error('Error creating vendor:', err);
//       res.status(500).json({ error: 'Internal server error' });
//     }
//   }
// };

// // Get all vendors
// const getAllVendors = async (req, res) => {
//   try {
//     const result = await query('SELECT * FROM vendors ORDER BY id');
//     res.json(result.rows);
//   } catch (err) {
//     console.error('Error fetching vendors:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Get a vendor by ID
// const getVendorById = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await query('SELECT * FROM vendors WHERE id = $1', [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Vendor not found' });
//     }

//     res.json(result.rows[0]);
//   } catch (err) {
//     console.error('Error fetching vendor:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Delete a vendor by ID
// const deleteVendor = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await query('DELETE FROM vendors WHERE id = $1 RETURNING *', [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Vendor not found' });
//     }

//     res.json({ message: 'Vendor deleted', vendor: result.rows[0] });
//   } catch (err) {
//     console.error('Error deleting vendor:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// module.exports={createVendor,getAllVendors,getVendorById,deleteVendor}

const { query } = require('../../db'); // Use your custom query function

// Create a new vendor
const createVendor = async (req, res) => {
  const { name, contact_email, phone_number } = req.body;

  try {
    const result = await query(
      'INSERT INTO vendors (name, contact_email, phone_number) VALUES ($1, $2, $3) RETURNING *',
      [name, contact_email, phone_number]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      // Unique constraint violation
      res.status(400).json({ error: 'Vendor with this name already exists.' });
    } else {
      console.error('Error creating vendor:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

// Get all vendors
const getAllVendors = async (req, res) => {
  try {
    const result = await query('SELECT * FROM vendors ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching vendors:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get a vendor by ID
const getVendorById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query('SELECT * FROM vendors WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching vendor:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete a vendor by ID
const deleteVendor = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query('DELETE FROM vendors WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    res.json({ message: 'Vendor deleted', vendor: result.rows[0] });
  } catch (err) {
    console.error('Error deleting vendor:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports={createVendor,getAllVendors,getVendorById,deleteVendor}
