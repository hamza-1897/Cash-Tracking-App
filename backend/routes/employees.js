const express = require('express');
const employeeController = require('../controllers/employeeController');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Public route - get all employees
router.get('/', employeeController.getAllEmployees);
router.get('/:id', employeeController.getEmployee);

// Admin routes
router.post('/', authMiddleware, employeeController.createEmployee);
router.put('/:id', authMiddleware, employeeController.updateEmployee);
router.delete('/:id', authMiddleware, employeeController.deleteEmployee);

module.exports = router;
