const express = require('express');
const { getAllOffices } = require('../../controllers/othersController/allOfficesController');
const authenticateToken = require('../../middleware/auth'); // If authentication is required

const router = express.Router();

// GET /all-offices
router.get('/all-offices', authenticateToken, getAllOffices); // Remove `authenticateToken` if not needed

module.exports = router;
