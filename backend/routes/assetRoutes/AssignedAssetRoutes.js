const express = require('express');
const {
  createAssignedAsset,
  getAssetAssignments,
  updateAssignedAsset,
  getAssignedAssetsByFilters,
  getAssetsByLoggedInUser,
  getAssetsBySubcategory
} = require('../../controllers/assetController/AssignedAssetController');

const authenticateToken = require('../../middleware/auth');

const router = express.Router();

// Create a new asset assignment
router.post('/assign-assets', authenticateToken, createAssignedAsset);

// Get all asset assignments
router.get('/asset-assignments', authenticateToken, getAssetAssignments);

// Get a single asset assignment by ID
//router.get('/asset-assignment/:assetId', authenticateToken, getAssetById);

// Update an asset assignment by ID
router.put('/asset-assignment/:assetId', authenticateToken, updateAssignedAsset);

router.get('/total-assigned-assets', authenticateToken, getAssignedAssetsByFilters);
// Get a single asset assignment by HRMSCODE
router.get('/assigned-assets/my-assets', authenticateToken,getAssetsByLoggedInUser);


// Route: GET /api/assets/by-subcategory/:subcategory_id
router.get('/assets/by-subcategory/:subcategory_id', authenticateToken, getAssetsBySubcategory);

module.exports = router;

module.exports = router;
