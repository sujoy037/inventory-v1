// controllers/assetAssignmentController.js
const { query } = require('../../db');

// 1. Create a new assignment
const createAssignment = async (req, res) => {
  const {
    category_id,
    subcategory_id,
    asset_tag,
    office_cd,
    hrms_id,
    user_name,
    assigned_on,
    returned_on,
    status = 'Assigned',
    usr_cd,
    posting_cd,
  } = req.body;

  try {
    const assignedDate =
      assigned_on?.trim() !== '' ? assigned_on : new Date().toISOString().split('T')[0];

    const returnedDate = returned_on?.trim() !== '' ? returned_on : null;

    const now = new Date();
    const datePart = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}`;
    const idPrefix = `ASSETUSER_${datePart}`;

    const countResult = await query(
      `SELECT COUNT(*) FROM asset_assign_user WHERE assignment_id LIKE $1`,
      [`${idPrefix}%`]
    );
    const todayCount = parseInt(countResult.rows[0].count) + 1;
    const paddedNumber = String(todayCount).padStart(4, '0');
    const assignment_id = `${idPrefix}_${paddedNumber}`;

    const result = await query(
      `INSERT INTO asset_assign_user 
        (assignment_id, category_id, subcategory_id, asset_tag, office_cd, hrms_id, user_name, assigned_on, returned_on, status, usr_cd, posting_cd)
       VALUES 
        ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
       RETURNING *`,
      [
        assignment_id,
        category_id,
        subcategory_id,
        asset_tag,
        office_cd,
        hrms_id,
        user_name,
        assignedDate,
        returnedDate,
        status,
        usr_cd,
        posting_cd,
      ]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating assignment:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// 2. Get all assigned assets (joined)
const getAllAssignments = async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        a.assignment_id,
        a.asset_tag,
        a.hrms_id,
        a.user_name,
        a.assigned_on,
        a.returned_on,
        a.usr_cd,
        a.status,
        a.office_cd,
        o.office_nm,
        o.office_type,
        a.category_id,
        c.name AS category_name,
        a.subcategory_id,
        s.name AS subcategory_name
      FROM asset_assign_user a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN subcategories s ON a.subcategory_id = s.id
      LEFT JOIN all_offices o ON a.office_cd = o.office_cd
      WHERE a.status = 'Assigned'
      ORDER BY a.assigned_on DESC
    `);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching assignments:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// 3. Get assignment by ID
const getAssignmentById = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('SELECT * FROM asset_assign_user WHERE assignment_id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Assignment not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching assignment:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// 4. Update assignment
const updateAssignment = async (req, res) => {
  const { id } = req.params;
  const {
    category_id,
    subcategory_id,
    asset_tag,
    office_cd,
    hrms_id,
    user_name,
    assigned_on,
    returned_on,
    status,
    usr_cd,
    posting_cd,
  } = req.body;

  try {
    const result = await query(
      `UPDATE asset_assign_user SET
        category_id = $1,
        subcategory_id = $2,
        asset_tag = $3,
        office_cd = $4,
        hrms_id = $5,
        user_name = $6,
        assigned_on = $7,
        returned_on = $8,
        status = $9,
        usr_cd = $10,
        posting_cd = $11
       WHERE assignment_id = $12
       RETURNING *`,
      [
        category_id,
        subcategory_id,
        asset_tag,
        office_cd,
        hrms_id,
        user_name,
        assigned_on,
        returned_on,
        status,
        usr_cd,
        posting_cd,
        id,
      ]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Assignment not found' });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error updating assignment:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// 5. Delete assignment
const deleteAssignment = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await query('DELETE FROM asset_assign_user WHERE assignment_id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Assignment not found' });
    }

    res.status(200).json({ message: 'Assignment deleted successfully' });
  } catch (error) {
    console.error('Error deleting assignment:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// 6. Release asset (user-initiated or admin)
const releaseAsset = async (req, res) => {
  const { assignment_id } = req.params;

  try {
    const sql = `
      UPDATE asset_assign_user
      SET status = 'Released',
          returned_on = CURRENT_DATE
      WHERE assignment_id = $1
        AND status != 'Released'
    `;

    const result = await query(sql, [assignment_id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Asset already released or not found.' });
    }

    return res.status(200).json({ message: 'Asset released successfully.' });
  } catch (err) {
    console.error('Asset release error:', err);
    return res.status(500).json({
      errorCode: 'RELEASE_FAILED',
      message: 'Failed to release the asset.',
    });
  }
};
const getReleasedAssets = async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        a.assignment_id,
        a.asset_tag,
        a.hrms_id,
        a.user_name,
        a.assigned_on,
        a.returned_on,
        a.usr_cd,
        a.status,
        a.office_cd,
        o.office_nm,
        o.office_type,
        a.category_id,
        c.name AS category_name,
        a.subcategory_id,
        s.name AS subcategory_name
      FROM asset_assign_user a
      LEFT JOIN categories c ON a.category_id = c.id
      LEFT JOIN subcategories s ON a.subcategory_id = s.id
      LEFT JOIN all_offices o ON a.office_cd = o.office_cd
      WHERE a.status = 'Released'
      ORDER BY a.returned_on DESC
    `);

    res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching released assets:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  createAssignment,
  getAllAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
  releaseAsset,
  getReleasedAssets
};
