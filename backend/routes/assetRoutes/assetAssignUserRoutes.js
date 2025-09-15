const express = require('express');
const router = express.Router();
const authenticateToken = require('../../middleware/auth'); // ✅ Middleware to verify JWT token

const {
  createAssignment,
  getAllAssignments,
  getAssignmentById,
  updateAssignment,
  deleteAssignment,
  releaseAsset,
  getReleasedAssets
} = require('../../controllers/assetController/assetAssignUserController');

// ✅ Create a new asset assignment
router.post('/user-assignments', authenticateToken, createAssignment);

// ✅ Get all active (Assigned) user-assignments
router.get('/user-assignments', authenticateToken, getAllAssignments);

// ✅ Get a specific assignment by assignment_id
router.get('/user-assignments/:id', authenticateToken, getAssignmentById);

// ✅ Update a specific assignment
router.put('/user-assignments/:id', authenticateToken, updateAssignment);

// ✅ Delete a specific assignment
router.delete('/user-assignments/:id', authenticateToken, deleteAssignment);

// ✅ Release an asset (change status to Released + set returned_on = CURRENT_DATE)
router.put('/assets/release/:assignment_id', authenticateToken, releaseAsset);

// ✅ Release asset list
router.get('/user-assignments/released', authenticateToken, getReleasedAssets);

module.exports = router;
