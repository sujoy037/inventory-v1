const express = require('express');
const {getUsrCd,getPostingsByUsrCd,getUsersByName} = require('../../controllers/userController/userCdController');  // Import the controller
const authenticateToken = require('../../middleware/auth');

const router = express.Router();

// POST route for user login
router.get('/users',authenticateToken,getUsrCd);

// GET /postings?usr_cd=USR001
router.get('/postings', getPostingsByUsrCd);

router.get('/users-by-name',authenticateToken,getUsersByName);

module.exports = router;
