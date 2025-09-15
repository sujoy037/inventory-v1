// const express = require('express');
// const {createLocation,getAllLocations,getLocationById,deleteLocation} = require('../../controllers/stockController/locationController');  // Import the controller
// const authenticateToken = require('../../middleware/auth');

// const router = express.Router();



// router.post('/create-location',authenticateToken, createLocation);
// router.get('/locations', authenticateToken, getAllLocations);
// // router.get('/:id', subcategoryController.getSubcategoryById);
// // router.delete('/:id', subcategoryController.deleteSubcategory);




// module.exports = router;

const express = require('express');
const {createLocation,getAllLocations,getLocationById,deleteLocation} = require('../../controllers/stockController/locationController');  // Import the controller
const authenticateToken = require('../../middleware/auth');

const router = express.Router();



router.post('/create-location',authenticateToken, createLocation);
router.get('/locations', authenticateToken, getAllLocations);
// router.get('/:id', subcategoryController.getSubcategoryById);
// router.delete('/:id', subcategoryController.deleteSubcategory);




module.exports = router;
