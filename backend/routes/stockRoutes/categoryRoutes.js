// const express = require('express');
// const {createCategory,getAllCategories} = require('../../controllers/stockController/categoryController');  // Import the controller
// const authenticateToken = require('../../middleware/auth');

// const router = express.Router();


// router.post('/create-category',authenticateToken,createCategory);
// router.get('/category',authenticateToken,getAllCategories);

// module.exports = router;

const express = require('express');
const {createCategory,getAllCategories} = require('../../controllers/stockController/categoryController');  // Import the controller
const authenticateToken = require('../../middleware/auth');

const router = express.Router();


router.post('/create-category',authenticateToken,createCategory);
router.get('/category',authenticateToken,getAllCategories);

module.exports = router;
