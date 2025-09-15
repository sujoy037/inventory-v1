const { query } = require('../../db');

// Helper to normalize input to array (if not array, wrap it)
const toArray = (val) => (Array.isArray(val) ? val : val ? [val] : [null]);

// Controller to assign multiple role and status entries for a specific user
const assignRoleAndStatus = async (req, res) => {
    let {
        usr_cd,
        charge_cd = null,
        role_cd,
        status_cd,
        office_cd = null,
        circle_cd = null,
        start_dt,
        end_dt = null,
    } = req.body;

    if (!usr_cd || !role_cd || !status_cd || !start_dt) {
        return res.status(400).json({
            error: 'usr_cd, role_cd, status_cd, and start_dt are required',
        });
    }

    // Normalize inputs to arrays to support multiples
    const chargeCds = toArray(charge_cd);
    const officeCds = toArray(office_cd);
    const circleCds = toArray(circle_cd);

    // Convert empty strings to null for dates
    const safeStartDt = start_dt === '' ? null : start_dt;
    const safeEndDt = end_dt === '' ? null : end_dt;

    try {
        const insertQuery = `
  INSERT INTO user_roles_status
    (usr_cd, charge_cd, role_cd, status_cd, office_cd, circle_cd, start_dt, end_dt)
  VALUES
    ($1, $2, $3, $4, $5, $6, $7, $8)
  ON CONFLICT (usr_cd, role_cd, status_cd, start_dt, charge_cd, office_cd, circle_cd) DO NOTHING
`;


        let insertedCount = 0;

        // Loop over all combinations of charge_cd, office_cd, circle_cd
        for (const charge of chargeCds) {
            for (const office of officeCds) {
                for (const circle of circleCds) {
                    const result = await query(insertQuery, [
                        usr_cd,
                        charge,
                        role_cd,
                        status_cd,
                        office,
                        circle,
                        safeStartDt,
                        safeEndDt,
                    ]);
                    // result.rowCount is 1 if insert happened, 0 if conflict (do nothing)
                    if (result.rowCount === 1) insertedCount++;
                }
            }
        }

        return res.status(200).json({
            message: 'Role and status assigned successfully',
            assignedUser: usr_cd,
            chargeCount: chargeCds.length,
            officeCount: officeCds.length,
            circleCount: circleCds.length,
            totalRecordsAttempted: chargeCds.length * officeCds.length * circleCds.length,
            totalRecordsInserted: insertedCount,
        });
    } catch (err) {
        console.error('Error assigning role and status:', err);
        return res.status(500).json({
            error: 'Failed to assign role and status',
            details: err.message,
        });
    }
};

// Controller to fetch all user roles and statuses
const fetchAllUserRolesStatus = async (req, res) => {
    try {
        const result = await query('SELECT * FROM user_roles_status');

        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'No records found' });
        }

        const countQuery = `
      SELECT 
        COUNT(DISTINCT usr_cd) AS total_users,
        COUNT(DISTINCT role_cd) AS total_roles,
        COUNT(DISTINCT charge_cd) AS total_charges,
        COUNT(DISTINCT status_cd) AS total_statuses,
        COUNT(DISTINCT office_cd) AS total_offices,
        COUNT(DISTINCT circle_cd) AS total_circles
      FROM user_roles_status
    `;

        const countResult = await query(countQuery);

        const {
            total_users,
            total_roles,
            total_charges,
            total_statuses,
            total_offices,
            total_circles,
        } = countResult.rows[0];

        return res.status(200).json({
            data: result.rows,
            totals: {
                total_users,
                total_roles,
                total_charges,
                total_statuses,
                total_offices,
                total_circles,
            },
        });
    } catch (err) {
        console.error('Error fetching records:', err);
        return res.status(500).json({
            error: 'Failed to fetch records',
            details: err.message,
        });
    }
};

module.exports = {
    assignRoleAndStatus,
    fetchAllUserRolesStatus,
};
