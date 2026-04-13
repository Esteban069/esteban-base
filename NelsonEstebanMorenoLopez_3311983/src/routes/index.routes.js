import { Router } from 'express';
import {
  getEmployees,
  getEmployee,
  createEmployee,
  createEmployeeSimple,
  updateEmployee,
  deleteEmployee
} from '../controllers/employees.controller.js';

const router = Router();

// GET
router.get('/employees', getEmployees);
router.get('/employees/:id', getEmployee);

// POST (los 2 que te pidieron)
router.post('/employees', createEmployee);
router.post('/employees-simple', createEmployeeSimple);

// PUT
router.put('/employees/:id', updateEmployee);

// DELETE
router.delete('/employees/:id', deleteEmployee);

export default router;