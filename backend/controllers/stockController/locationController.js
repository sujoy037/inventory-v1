// const { query } = require('../../db'); // Your custom query function

// // Create a new location
// const createLocation = async (req, res) => {
//   const { name, description } = req.body;

//   try {
//     const result = await query(
//       'INSERT INTO locations (name, description) VALUES ($1, $2) RETURNING *',
//       [name, description]
//     );
//     res.status(201).json(result.rows[0]);
//   } catch (err) {
//     console.error('Error creating location:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Get all locations
// const getAllLocations = async (req, res) => {
//   try {
//     const result = await query('SELECT * FROM locations ORDER BY id');
//     res.json(result.rows);
//   } catch (err) {
//     console.error('Error fetching locations:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Get a location by ID
// const getLocationById = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await query('SELECT * FROM locations WHERE id = $1', [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Location not found' });
//     }

//     res.json(result.rows[0]);
//   } catch (err) {
//     console.error('Error fetching location:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// // Delete a location by ID
// const deleteLocation = async (req, res) => {
//   const { id } = req.params;

//   try {
//     const result = await query('DELETE FROM locations WHERE id = $1 RETURNING *', [id]);

//     if (result.rows.length === 0) {
//       return res.status(404).json({ error: 'Location not found' });
//     }

//     res.json({ message: 'Location deleted', location: result.rows[0] });
//   } catch (err) {
//     console.error('Error deleting location:', err);
//     res.status(500).json({ error: 'Internal server error' });
//   }
// };

// module.exports={createLocation,getAllLocations,getLocationById,deleteLocation}

const { query } = require('../../db'); // Your custom query function

// Create a new location
const createLocation = async (req, res) => {
  const { name, description } = req.body;

  try {
    const result = await query(
      'INSERT INTO locations (name, description) VALUES ($1, $2) RETURNING *',
      [name, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error('Error creating location:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get all locations
const getAllLocations = async (req, res) => {
  try {
    const result = await query('SELECT * FROM locations ORDER BY id');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching locations:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Get a location by ID
const getLocationById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query('SELECT * FROM locations WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Location not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error fetching location:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Delete a location by ID
const deleteLocation = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await query('DELETE FROM locations WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Location not found' });
    }

    res.json({ message: 'Location deleted', location: result.rows[0] });
  } catch (err) {
    console.error('Error deleting location:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports={createLocation,getAllLocations,getLocationById,deleteLocation}