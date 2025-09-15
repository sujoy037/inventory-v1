// const { query } = require('../../db'); // Import query function from db.js // Import your database connection file

// const createCategory = async (req, res) => {
//   const { name } = req.body;

//   try {
//     const result = await query(
//       'INSERT INTO categories (name) VALUES ($1) RETURNING *',
//       [name]
//     );
//     res.status(201).json(result.rows[0]);
//   } catch (err) {
//     if (err.code === '23505') {
//       // Unique violation
//       res.status(400).json({ error: 'Category already exists.' });
//     } else {
//       console.error('Error creating category:', err);
//       res.status(500).json({ error: 'Internal server error' });
//     }
//   }
// };

// // Get all categories
// const getAllCategories = async (req, res) => {
//   try {
//     const result = await query('SELECT * FROM categories ORDER BY id');
//     res.json(result.rows);
//   } catch (err) {
//     console.error('Error fetching categories:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Get a category by ID
// const getCategoryById = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await query('SELECT * FROM categories WHERE id = $1', [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Category not found' });
//     }

//     res.json(result.rows[0]);
//   } catch (err) {
//     console.error('Error fetching category:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Delete a category by ID
// const deleteCategory = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await query('DELETE FROM categories WHERE id = $1 RETURNING *', [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Category not found' });
//     }

//     res.json({ message: 'Category deleted', category: result.rows[0] });
//   } catch (err) {
//     console.error('Error deleting category:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };



// module.exports = {
//     createCategory,getAllCategories,getCategoryById,deleteCategory
// };

const { query } = require('../../db'); // Import query function from db.js // Import your database connection file

const createCategory = async (req, res) => {
  const { name } = req.body;

  try {
    const result = await query(
      'INSERT INTO categories (name) VALUES ($1) RETURNING *',
      [name]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      // Unique violation
      res.status(400).json({ error: 'Category already exists.' });
    } else {
      console.error('Error creating category:', err);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
};

// Get all categories
const getAllCategories = async (req, res) => {
  try {
    const result = await query('SELECT * FROM categories ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching categories:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get a category by ID
const getCategoryById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query('SELECT * FROM categories WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching category:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete a category by ID
const deleteCategory = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query('DELETE FROM categories WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json({ message: 'Category deleted', category: result.rows[0] });
  } catch (err) {
    console.error('Error deleting category:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};



module.exports = {
    createCategory,getAllCategories,getCategoryById,deleteCategory
};
