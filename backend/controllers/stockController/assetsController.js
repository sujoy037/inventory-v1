// const { query } = require('../../db');

// // Create a new asset
// const createAsset = async (req, res) => {
//   const {
//     subcategory_id,
//     vendor_id,
//     location_id,
//     usr_cd,
//     posting_cd,
//     asset_tag,
//     serial_number,
//     model,
//     purchase_date,
//     warranty_start,
//     warranty_expiry,
//     status,
//     notes,
//   } = req.body;

//   try {
//     const result = await query(
//       `INSERT INTO assets (
//           subcategory_id,
//           vendor_id,
//           location_id,
//           usr_cd,
//           posting_cd,
//           asset_tag,
//           serial_number,
//           model,
//           purchase_date,
//           warranty_start,
//           warranty_expiry,
//           status,
//           notes
//         ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)
//         RETURNING *`,
//       [
//         subcategory_id || null,
//         vendor_id || null,
//         location_id || null,
//         usr_cd,
//         posting_cd,
//         asset_tag,
//         serial_number || null,
//         model || null,
//         purchase_date || null,
//         warranty_start || null,
//         warranty_expiry || null,
//         status || null,
//         notes || null,
//       ]
//     );
//     res.status(201).json(result.rows[0]);
//   } catch (err) {
//     if (err.code === '23505') {
//       // Unique violation, likely on asset_tag
//       res.status(400).json({ error: 'Asset with this asset_tag already exists.' });
//     } else if (err.code === '23503') {
//       // Foreign key violation
//       res.status(400).json({ error: 'Foreign key constraint failed. Check referenced IDs and usr_cd/posting_cd.' });
//     } else {
//       console.error('Error creating asset:', err);
//       res.status(500).json({ error: 'Internal server error' });
//     }
//   }
// };

// // Get all assets
// const getAllAssets = async (req, res) => {
//   try {
//     const result = await query('SELECT * FROM assets ORDER BY id');
//     res.json(result.rows);
//   } catch (err) {
//     console.error('Error fetching assets:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Get an asset by ID
// const getAssetById = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await query('SELECT * FROM assets WHERE id = $1', [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Asset not found' });
//     }

//     res.json(result.rows[0]);
//   } catch (err) {
//     console.error('Error fetching asset:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Delete an asset by ID
// const deleteAsset = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await query('DELETE FROM assets WHERE id = $1 RETURNING *', [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Asset not found' });
//     }

//     res.json({ message: 'Asset deleted', asset: result.rows[0] });
//   } catch (err) {
//     console.error('Error deleting asset:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };


// module.exports={createAsset,getAllAssets,getAssetById,deleteAsset}

const { query } = require('../../db');

// Create a new asset
const createAsset = async (req, res) => {
  const {
    category_id,
    subcategory_id,
    vendor_id,
    location_id,
    usr_cd,
    posting_cd,
    asset_tag,
    serial_number,
    model,
    purchase_date,
    order_no,
    order_date,
    warranty_start,
    warranty_expiry,
    status,
    notes,
  } = req.body;

  try {
    const result = await query(
      `INSERT INTO assets (
          category_id,
          subcategory_id,
          vendor_id,
          location_id,
          usr_cd,
          posting_cd,
          asset_tag,
          serial_number,
          model,
          purchase_date,
          order_no,
          order_date,
          warranty_start,
          warranty_expiry,
          status,
          notes
        ) VALUES (
          $1, $2, $3, $4, $5, $6, $7,
          $8, $9, $10, $11, $12,
          $13, $14, $15, $16
        ) RETURNING *`,
      [
        category_id || null,
        subcategory_id || null,
        vendor_id || null,
        location_id || null,
        usr_cd,
        posting_cd,
        asset_tag,
        serial_number || null,
        model || null,
        purchase_date || null,
        order_no || null,
        order_date || null,
        warranty_start || null,
        warranty_expiry || null,
        status || null,
        notes || null,
      ]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      res.status(400).json({ error: 'Asset with this asset_tag already exists.' });
    } else if (err.code === '23503') {
      res.status(400).json({ error: 'Foreign key constraint failed. Check referenced IDs and usr_cd/posting_cd.' });
    } else {
      console.error('Error creating asset:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

// Get all assets
const getAllAssets = async (req, res) => {
  try {
    const result = await query('SELECT * FROM assets ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching assets:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get an asset by ID
const getAssetById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query('SELECT * FROM assets WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Asset not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching asset:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete an asset by ID
const deleteAsset = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query('DELETE FROM assets WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Asset not found' });
    }

    res.json({ message: 'Asset deleted', asset: result.rows[0] });
  } catch (err) {
    console.error('Error deleting asset:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get assets by location ID
const getAssetsByLocation = async (req, res) => {
  const { locationId } = req.params;

  if (!locationId) {
    return res.status(400).json({ error: 'Location ID is required' });
  }

  try {
    const result = await query(
      'SELECT id, asset_tag FROM assets WHERE location_id = $1 ORDER BY asset_tag',
      [locationId]
    );
    res.status(200).json(result.rows);
  } catch (err) {
    console.error('Error fetching assets by location:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};


const getAssetsByFilters = async (req, res) => {
  try {
    const { category_id, subcategory_id, location_id } = req.query;

    const sql = `
      SELECT
        a.*,
        c.name AS category_name,
        sc.name AS subcategory_name,
        l.name AS location_name
      FROM assets a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN subcategories sc ON a.subcategory_id = sc.id
      LEFT JOIN locations l ON a.location_id = l.id
      WHERE 1 = 1
        AND ($1::integer IS NULL OR a.category_id = $1)
        AND ($2::integer IS NULL OR a.subcategory_id = $2)
        AND ($3::integer IS NULL OR a.location_id = $3)
      ORDER BY a.asset_tag
    `;

    const result = await query(sql, [
      category_id || null,
      subcategory_id || null,
      location_id || null,
    ]);

    res.status(200).json({
      message: 'Assets fetched successfully.',
      data: result.rows,
    });
  } catch (err) {
    console.error('getAssetsByFilters error:', err);
    res.status(500).json({
      error: 'INTERNAL_SERVER_ERROR',
      message: 'Failed to fetch assets by filters',
    });
  }
};




module.exports = {
  createAsset,
  getAllAssets,
  getAssetById,
  deleteAsset,
  getAssetsByLocation,getAssetsByFilters
};
