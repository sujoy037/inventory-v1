const { query } = require('../../db');

// Create a new complaint
const createComplaint = async (req, res) => {
  const {
    assignment_id,
    complaint_type,
    complaint_description,
    priority = 'Medium',
    category_id,
    subcategory_id,
    location_id,
    usr_cd,
    posting_cd
  } = req.body;

  if (!assignment_id || !complaint_type || !complaint_description) {
    return res.status(400).json({ message: 'assignment_id, complaint_type and complaint_description are required' });
  }

  try {
    const result = await query(
      `INSERT INTO asset_complaints (
        assignment_id,
        complaint_type,
        complaint_description,
        priority,
        category_id,
        subcategory_id,
        location_id,
        usr_cd,
        posting_cd
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *`,
      [
        assignment_id,
        complaint_type,
        complaint_description,
        priority,
        category_id || null,
        subcategory_id || null,
        location_id || null,
        usr_cd || null,
        posting_cd || null
      ]
    );

    res.status(201).json({ message: 'Complaint created', data: result.rows[0] });
  } catch (err) {
    console.error('Error creating complaint:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all complaints with optional filters: status, category_id, location_id, etc.
const getAllComplaints = async (req, res) => {
  try {
    const { complaint_status, category_id, location_id, subcategory_id } = req.query;

    let baseQuery = `
      SELECT
        ac.*,
        aa.asset_tag,
        aa.name_of_user,
        aa.hrms_id_of_user,
        c.name AS category_name,
        sc.name AS subcategory_name,
        l.name AS location_name
      FROM asset_complaints ac
      JOIN asset_assignments aa ON ac.assignment_id = aa.assignment_id
      LEFT JOIN categories c ON ac.category_id = c.id
      LEFT JOIN subcategories sc ON ac.subcategory_id = sc.id
      LEFT JOIN locations l ON ac.location_id = l.id
      WHERE 1=1
    `;

    const params = [];
    let paramIndex = 1;

    if (complaint_status) {
      baseQuery += ` AND ac.complaint_status = $${paramIndex++}`;
      params.push(complaint_status);
    }
    if (category_id) {
      baseQuery += ` AND ac.category_id = $${paramIndex++}`;
      params.push(category_id);
    }
    if (location_id) {
      baseQuery += ` AND ac.location_id = $${paramIndex++}`;
      params.push(location_id);
    }
    if (subcategory_id) {
      baseQuery += ` AND ac.subcategory_id = $${paramIndex++}`;
      params.push(subcategory_id);
    }

    baseQuery += ` ORDER BY ac.complaint_date DESC`;

    const result = await query(baseQuery, params);

    res.json({ data: result.rows });
  } catch (err) {
    console.error('Error fetching complaints:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update complaint status, resolution notes, technician, etc.
const updateComplaint = async (req, res) => {
  const { id } = req.params;
  const { complaint_status, resolution_notes, technician } = req.body;

  if (!complaint_status) {
    return res.status(400).json({ message: 'complaint_status is required' });
  }

  try {
    const result = await query(
      `UPDATE asset_complaints
       SET complaint_status = $1,
           resolution_notes = $2,
           technician = $3,
           resolved_date = CASE WHEN $1 = 'Resolved' THEN NOW() ELSE NULL END
       WHERE id = $4
       RETURNING *`,
      [complaint_status, resolution_notes || null, technician || null, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    res.json({ message: 'Complaint updated', data: result.rows[0] });
  } catch (err) {
    console.error('Error updating complaint:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createComplaint, getAllComplaints, updateComplaint };
