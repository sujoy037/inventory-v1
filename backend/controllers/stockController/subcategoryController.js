// const { query } = require('../../db'); // Use your defined query function

// // Create a new subcategory
// const createSubcategory = async (req, res) => {
//   const { category_id, name } = req.body;

//   try {
//     const result = await query(
//       'INSERT INTO subcategories (category_id, name) VALUES ($1, $2) RETURNING *',
//       [category_id, name]
//     );
//     res.status(201).json(result.rows[0]);
//   } catch (err) {
//     if (err.code === '23505') {
//       // Unique constraint violation
//       res.status(400).json({ error: 'Subcategory with this name already exists in this category.' });
//     } else if (err.code === '23503') {
//       // Foreign key violation
//       res.status(400).json({ error: 'Referenced category_id does not exist.' });
//     } else {
//       console.error('Error creating subcategory:', err);
//       res.status(500).json({ error: 'Internal server error' });
//     }
//   }
// };

// // Get all subcategories with category name
// const getAllSubcategories = async (req, res) => {
//   try {
//     const result = await query(`
//       SELECT 
//         s.id AS subcategory_id,
//         s.name AS subcategory_name,
//         c.id AS category_id,
//         c.name AS category_name
//       FROM subcategories s
//       LEFT JOIN categories c ON s.category_id = c.id
//       ORDER BY s.id
//     `);

//     // Format the rows to match frontend expected structure
//     const subcategories = result.rows.map(row => ({
//       id: row.subcategory_id,
//       name: row.subcategory_name,
//       category: {
//         id: row.category_id,
//         name: row.category_name,
//       }
//     }));

//     res.json(subcategories);
//   } catch (err) {
//     console.error('Error fetching subcategories:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };


// // Get a subcategory by ID
// const getSubcategoryById = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await query('SELECT * FROM subcategories WHERE id = $1', [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Subcategory not found' });
//     }

//     res.json(result.rows[0]);
//   } catch (err) {
//     console.error('Error fetching subcategory:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Delete a subcategory by ID
// const deleteSubcategory = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await query('DELETE FROM subcategories WHERE id = $1 RETURNING *', [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Subcategory not found' });
//     }

//     res.json({ message: 'Subcategory deleted', subcategory: result.rows[0] });
//   } catch (err) {
//     console.error('Error deleting subcategory:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// module.exports={createSubcategory,getAllSubcategories,getSubcategoryById,deleteSubcategory}

const { query } = require('../../db'); // Use your defined query function

// Create a new subcategory
const createSubcategory = async (req, res) => {
  const { category_id, name } = req.body;

  try {
    const result = await query(
      'INSERT INTO subcategories (category_id, name) VALUES ($1, $2) RETURNING *',
      [category_id, name]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      // Unique constraint violation
      res.status(400).json({ error: 'Subcategory with this name already exists in this category.' });
    } else if (err.code === '23503') {
      // Foreign key violation
      res.status(400).json({ error: 'Referenced category_id does not exist.' });
    } else {
      console.error('Error creating subcategory:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

// Get all subcategories with category name
const getAllSubcategories = async (req, res) => {
  try {
    const result = await query(`
      SELECT 
        s.id AS subcategory_id,
        s.name AS subcategory_name,
        c.id AS category_id,
        c.name AS category_name
      FROM subcategories s
      LEFT JOIN categories c ON s.category_id = c.id
      ORDER BY s.id
    `);

    // Format the rows to match frontend expected structure
    const subcategories = result.rows.map(row => ({
      id: row.subcategory_id,
      name: row.subcategory_name,
      category: {
        id: row.category_id,
        name: row.category_name,
      }
    }));

    res.json(subcategories);
  } catch (err) {
    console.error('Error fetching subcategories:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};


// Get a subcategory by ID
const getSubcategoryById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query('SELECT * FROM subcategories WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Subcategory not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching subcategory:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete a subcategory by ID
const deleteSubcategory = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query('DELETE FROM subcategories WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Subcategory not found' });
    }

    res.json({ message: 'Subcategory deleted', subcategory: result.rows[0] });
  } catch (err) {
    console.error('Error deleting subcategory:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports={createSubcategory,getAllSubcategories,getSubcategoryById,deleteSubcategory}
