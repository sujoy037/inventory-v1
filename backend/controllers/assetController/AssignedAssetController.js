const { query } = require('../../db');

// Create asset assignment
const createAssignedAsset = async (req, res) => {
  try {
    const {
      category_id,
      subcategory_id,
      vendor_id,
      location_id,
      asset_tag,
      name_of_user,
      building,
      floor,
      room_no,
      assignment_date,
      hrms_id_of_user,
      usr_cd,
      posting_cd,
      status_cd,
      office_cd,
      office_type
    } = req.body;

    if (!subcategory_id || !vendor_id || !location_id || !asset_tag || !name_of_user || !hrms_id_of_user) {
      return res.status(400).json({
        errorCode: 'MISSING_REQUIRED_FIELDS',
        message: 'Some required fields are missing.'
      });
    }
       // Check if this asset_tag is already assigned and not yet returned
    const existingCheck = await query(
      `SELECT 1 FROM asset_assignments WHERE asset_tag = $1`,
      [asset_tag]
    );

    if (existingCheck.rows.length > 0) {
      return res.status(409).json({
        errorCode: 'ASSET_ALREADY_ASSIGNED',
        message: `Asset tag "${asset_tag}" is already assigned and not returned.`
      });
    }

    const finalAssignmentDate = assignment_date && /^\d{4}-\d{2}-\d{2}$/.test(assignment_date)
      ? assignment_date
      : new Date().toISOString().slice(0, 10);

    const assignmentId = `ASSET-${finalAssignmentDate.replace(/-/g, '')}-${Date.now()}`;

    const insertQuery = `
      INSERT INTO asset_assignments (
        assignment_id, category_id, subcategory_id, vendor_id, location_id,
        asset_tag, name_of_user, building, floor, room_no,
        assignment_date, hrms_id_of_user, usr_cd, posting_cd, status_cd,
        office_cd, office_type
      ) VALUES (
        $1, $2, $3, $4, $5,
        $6, $7, $8, $9, $10,
        $11, $12, $13, $14, $15,
        $16, $17
      ) RETURNING assignment_id;
    `;

    const result = await query(insertQuery, [
      assignmentId,
      category_id || null,
      subcategory_id,
      vendor_id,
      location_id,
      asset_tag,
      name_of_user,
      building || null,
      floor || null,
      room_no || null,
      finalAssignmentDate,
      hrms_id_of_user,
      usr_cd || null,
      posting_cd || null,
      status_cd || null,
      office_cd || null,
      office_type || null
    ]);

    return res.status(201).json({
      message: 'Asset assigned successfully!',
      data: { assignment_id: result.rows[0].assignment_id }
    });

  } catch (err) {
    console.error('Error creating assigned asset:', err);
    return res.status(500).json({
      errorCode: 'INTERNAL_SERVER_ERROR',
      message: 'Failed to assign asset',
      errorDetails: err.message || err
    });
  }
};

// Update asset assignment
const updateAssignedAsset = async (req, res) => {
  const { assetId } = req.params;
  const {
    category_id,
    subcategory_id,
    vendor_id,
    location_id,
    asset_tag,
    name_of_user,
    building,
    floor,
    room_no,
    assignment_date,
    hrms_id_of_user,
    usr_cd,
    posting_cd,
    status_cd,
    office_cd,
    office_type
  } = req.body;

  try {
    if (!assetId) {
      return res.status(400).json({
        errorCode: 'MISSING_ASSET_ID',
        message: 'Asset ID is required.'
      });
    }

    const updateQuery = `
      UPDATE asset_assignments
      SET category_id = $1,
          subcategory_id = $2,
          vendor_id = $3,
          location_id = $4,
          asset_tag = $5,
          name_of_user = $6,
          building = $7,
          floor = $8,
          room_no = $9,
          assignment_date = $10,
          hrms_id_of_user = $11,
          usr_cd = $12,
          posting_cd = $13,
          status_cd = $14,
          office_cd = $15,
          office_type = $16
      WHERE assignment_id = $17
      RETURNING assignment_id;
    `;

    const result = await query(updateQuery, [
      category_id || null,
      subcategory_id,
      vendor_id,
      location_id,
      asset_tag,
      name_of_user,
      building || null,
      floor || null,
      room_no || null,
      assignment_date || new Date().toISOString().slice(0, 10),
      hrms_id_of_user,
      usr_cd || null,
      posting_cd || null,
      status_cd || null,
      office_cd || null,
      office_type || null,
      assetId
    ]);

    if (result.rowCount === 0) {
      return res.status(404).json({
        errorCode: 'ASSET_NOT_FOUND',
        message: 'No asset found with the provided ID.'
      });
    }

    return res.status(200).json({
      message: 'Asset updated successfully.',
      data: { assignment_id: result.rows[0].assignment_id }
    });

  } catch (err) {
    console.error('Error updating asset assignment:', err);
    return res.status(500).json({
      errorCode: 'INTERNAL_SERVER_ERROR',
      message: 'Failed to update asset',
      errorDetails: err.message || err
    });
  }
};

// Get all asset assignments
const getAssetAssignments = async (req, res) => {
  try {
    const result = await query(`
      SELECT * FROM asset_assignments
      ORDER BY assignment_date DESC
    `);

    return res.status(200).json({
      message: 'Asset assignments retrieved successfully.',
      data: result.rows
    });

  } catch (err) {
    console.error('Error retrieving asset assignments:', err);
    return res.status(500).json({
      errorCode: 'INTERNAL_SERVER_ERROR',
      message: 'Error retrieving asset assignments.',
      errorDetails: err.message || err
    });
  }
};

// Get asset by ID
const getAssetById = async (req, res) => {
  const { assetId } = req.params;

  try {
    const result = await query(
      'SELECT * FROM asset_assignments WHERE assignment_id = $1 LIMIT 1;',
      [assetId]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({
        errorCode: 'ASSET_NOT_FOUND',
        message: 'No asset found with the provided ID.'
      });
    }

    return res.status(200).json({
      message: 'Asset assignment retrieved successfully.',
      data: result.rows[0]
    });

  } catch (err) {
    console.error('Error retrieving asset assignment:', err);
    return res.status(500).json({
      errorCode: 'INTERNAL_SERVER_ERROR',
      message: 'Error retrieving asset assignment.',
      errorDetails: err.message || err
    });
  }
};

// GET /api/assigned-assets?category_id=1&subcategory_id=2&location_id=3&office_nm=XYZ
const getAssignedAssetsByFilters = async (req, res) => {
  const { category_id, subcategory_id, location_id, office_nm, office_type } = req.query;

  try {
    const values = [];
    const whereClauses = [];

    if (category_id) {
      values.push(category_id);
      whereClauses.push(`aa.category_id = $${values.length}`);
    }

    if (subcategory_id) {
      values.push(subcategory_id);
      whereClauses.push(`aa.subcategory_id = $${values.length}`);
    }

    if (location_id) {
      values.push(location_id);
      whereClauses.push(`aa.location_id = $${values.length}`);
    }

    if (office_nm) {
      values.push(`%${office_nm.trim()}%`);
      whereClauses.push(`TRIM(o.office_nm) ILIKE $${values.length}`);
    }

    if (office_type) {
      values.push(office_type.trim());
      whereClauses.push(`o.office_type = $${values.length}`);
    }

    const whereSQL = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';

    const sql = `
      SELECT 
        aa.assignment_id,
        aa.asset_tag,
        aa.name_of_user,
        aa.assignment_date,
        aa.hrms_id_of_user,
        aa.building,
        aa.floor,
        aa.room_no,
        aa.status_cd,
        c.name AS category_name,
        sc.name AS subcategory_name,
        l.name AS location_name,
        o.office_nm AS office_name,
        o.office_type
      FROM asset_assignments aa
      LEFT JOIN categories c ON aa.category_id = c.id
      LEFT JOIN subcategories sc ON aa.subcategory_id = sc.id
      LEFT JOIN locations l ON aa.location_id = l.id
      LEFT JOIN all_offices o ON aa.office_cd = o.office_cd AND aa.office_type = o.office_type
      ${whereSQL}
      ORDER BY aa.assignment_date DESC;
    `;

    const result = await query(sql, values);

    res.status(200).json({ data: result.rows });

  } catch (err) {
    console.error('Error fetching assigned assets:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};
// Get assets assigned to logged-in user (HRMS code from req.user.hrmsCode)
const getAssetsByLoggedInUser = async (req, res) => {
  try {
    const hrmsId = req.user?.hrmsCode;  // Use correct key matching JWT payload

    if (!hrmsId) {
      return res.status(401).json({
        errorCode: 'UNAUTHORIZED',
        message: 'HRMS ID not found for logged-in user.'
      });
    }

    const sql = `
      SELECT 
        aa.assignment_id,
        aa.asset_tag,
        aa.name_of_user,
        aa.assignment_date,
        aa.hrms_id_of_user,
        aa.building,
        aa.floor,
        aa.room_no,
        aa.status_cd,
        c.name AS category_name,
        sc.name AS subcategory_name,
        l.name AS location_name,
        o.office_nm AS office_name,
        o.office_type
      FROM asset_assignments aa
      LEFT JOIN categories c ON aa.category_id = c.id
      LEFT JOIN subcategories sc ON aa.subcategory_id = sc.id
      LEFT JOIN locations l ON aa.location_id = l.id
      LEFT JOIN all_offices o ON aa.office_cd = o.office_cd AND aa.office_type = o.office_type
      WHERE aa.hrms_id_of_user = $1
      ORDER BY aa.assignment_date DESC;
    `;

    const result = await query(sql, [hrmsId]);


    return res.status(200).json({
      message: 'Assets retrieved for logged-in user.',
      data: result.rows
    });

  } catch (err) {
    console.error('Error fetching user assets:', err);
    return res.status(500).json({
      errorCode: 'INTERNAL_SERVER_ERROR',
      message: 'Failed to retrieve assets.',
      errorDetails: err.message || err
    });
  }
};


// GET /api/assets/by-subcategory/:subcategory_id
const getAssetsBySubcategory = async (req, res) => {
  const { subcategory_id } = req.params;

  if (!subcategory_id) {
    return res.status(400).json({
      errorCode: 'MISSING_SUBCATEGORY_ID',
      message: 'Subcategory ID is required.',
    });
  }

  try {
    const sql = `
      SELECT 
        aa.assignment_id,
        aa.asset_tag,
        aa.name_of_user,
        aa.assignment_date,
        aa.hrms_id_of_user,
        aa.status_cd,
        c.name AS category_name,
        sc.name AS subcategory_name,
        l.name AS location_name,
        o.office_nm AS office_name
      FROM asset_assignments aa
      LEFT JOIN categories c ON aa.category_id = c.id
      LEFT JOIN subcategories sc ON aa.subcategory_id = sc.id
      LEFT JOIN locations l ON aa.location_id = l.id
      LEFT JOIN all_offices o ON aa.office_cd = o.office_cd
      WHERE aa.subcategory_id = $1
      ORDER BY aa.assignment_date DESC;
    `;

    const result = await query(sql, [subcategory_id]);

    return res.status(200).json({
      message: 'Assets retrieved for subcategory.',
      data: result.rows
    });

  } catch (err) {
    console.error('Error fetching assets by subcategory:', err);
    return res.status(500).json({
      errorCode: 'INTERNAL_SERVER_ERROR',
      message: 'Failed to retrieve assets.',
      errorDetails: err.message || err
    });
  }
};




module.exports = {
  createAssignedAsset,
  updateAssignedAsset,
  getAssetAssignments,
  getAssignedAssetsByFilters,
 getAssetsByLoggedInUser,
 getAssetsBySubcategory
}
