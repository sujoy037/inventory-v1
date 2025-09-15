// const express = require('express');
// const {createVendor,getAllVendors,getVendorById,deleteVendor} = require('../../controllers/stockController/vendorsController');  // Import the controller
// const authenticateToken = require('../../middleware/auth');

// const router = express.Router();


// router.post('/create-vendor',authenticateToken,createVendor);
// router.get('/vendors',authenticateToken,getAllVendors);

// module.exports = router;

const express = require('express');
const {createVendor,getAllVendors,getVendorById,deleteVendor} = require('../../controllers/stockController/vendorsController');  // Import the controller
const authenticateToken = require('../../middleware/auth');

const router = express.Router();


router.post('/create-vendor',authenticateToken,createVendor);
router.get('/vendors',authenticateToken,getAllVendors);

module.exports = router;
