import { Router } from "express";
import {
  createEmployee,
  createEmployeeSimple,
  deleteEmployee,
  getEmployee,
  getEmployees,
  updateEmployee,
} from "../controllers/employees.controller.js";

const router = Router();

// GET
router.get("/employees", getEmployees);
router.get("/employees/:id", getEmployee);

// POST
router.post("/employees", createEmployee);
router.post("/employees-simple", createEmployeeSimple); // 👈 ESTE ES EL NUEVO

// UPDATE
router.patch("/employees/:id", updateEmployee);

// DELETE
router.delete("/employees/:id", deleteEmployee);

export default router;