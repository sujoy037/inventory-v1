// const express = require('express');
// const {getDesignationCd} = require('../../controllers/othersController/designationcdController');  // Import the controller
// const authenticateToken = require('../../middleware/auth');

// const router = express.Router();

// // POST route for user login
// router.get('/designation-cd',authenticateToken,getDesignationCd);

// module.exports = router;

const express = require('express');
const {getDistCd} = require('../../controllers/othersController/distcdController');  // Import the controller
const authenticateToken = require('../../middleware/auth');

const router = express.Router();

// POST route for user login
router.get('/dist-cd',authenticateToken,getDistCd);

module.exports = router;