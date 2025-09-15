const express = require('express');
const {createSubcategory,getAllSubcategories,getSubcategoryById,deleteSubcategory} = require('../../controllers/stockController/subcategoryController');  // Import the controller
const authenticateToken = require('../../middleware/auth');

const router = express.Router();



router.post('/crete-subcategory',authenticateToken, createSubcategory);
router.get('/subcategory', authenticateToken, getAllSubcategories);
// router.get('/:id', subcategoryController.getSubcategoryById);
// router.delete('/:id', subcategoryController.deleteSubcategory);




module.exports = router;
