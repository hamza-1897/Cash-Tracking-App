const express = require('express');
const areaController = require('../controllers/areaController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Public route - get active areas
router.get('/active', areaController.getActiveAreas);

// All areas (for admin)
router.get('/', authMiddleware, areaController.getAllAreas);
router.get('/:id', authMiddleware, areaController.getArea);

// Admin routes
router.post('/', authMiddleware, areaController.createArea);
router.put('/:id', authMiddleware, areaController.updateArea);
router.delete('/:id', authMiddleware, areaController.deleteArea);

module.exports = router;
