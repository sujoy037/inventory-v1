const express = require('express');
const {getStatuses} = require('../../controllers/userController/statusController');  // Import the controller
const authenticateToken = require('../../middleware/auth');

const router = express.Router();

// POST route for user login
router.get('/statuses',authenticateToken,getStatuses);

module.exports = router;
