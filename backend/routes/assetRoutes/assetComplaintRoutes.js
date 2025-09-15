const express = require('express');
const router = express.Router();
const controller = require('../../controllers/assetController/assetComplaintController');

// POST /api/complaints
router.post('/asset-complain', controller.createComplaint);

// GET /api/complaints
router.get('/complain', controller.getAllComplaints);

// PUT /api/complaints/:id
router.put('/asset-complain/:id', controller.updateComplaint);

module.exports = router;
