// const express = require('express');
// const {createAsset,getAllAssets,getAssetById,deleteAsset} = require('../../controllers/stockController/assetsController');  // Import the controller
// const authenticateToken = require('../../middleware/auth');

// const router = express.Router();


// router.post('/create-assets',authenticateToken,createAsset);
// router.get('/assets',authenticateToken,getAllAssets);

// module.exports = router;


const express = require('express');
const {createAsset,getAllAssets,getAssetById,deleteAsset,getAssetsByLocation,getAssetsByFilters} = require('../../controllers/stockController/assetsController');  // Import the controller
const authenticateToken = require('../../middleware/auth');

const router = express.Router();


router.post('/create-assets',authenticateToken,createAsset);
router.get('/assets',authenticateToken,getAllAssets);
router.get('/assets/location/:locationId', authenticateToken, getAssetsByLocation); 
router.get('/total-assets',authenticateToken,getAssetsByFilters);

module.exports = router;
