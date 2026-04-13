// simulamos base de datos en memoria
let employees = [
  { id: 1, name: "Esteban", salary: 2000 }
];

let currentId = 2;

// GET ALL
export const getEmployees = async (req, res) => {
  try {
    res.json(employees);
  } catch (error) {
    return res.status(500).json({ message: "Something goes wrong" });
  }
};

// GET ONE
export const getEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const employee = employees.find(e => e.id == id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.json(employee);
  } catch (error) {
    return res.status(500).json({ message: "Something goes wrong" });
  }
};

// DELETE
export const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const index = employees.findIndex(e => e.id == id);

    if (index === -1) {
      return res.status(404).json({ message: "Employee not found" });
    }

    employees.splice(index, 1);

    res.sendStatus(204);
  } catch (error) {
    return res.status(500).json({ message: "Something goes wrong" });
  }
};

// POST 1
export const createEmployee = async (req, res) => {
  try {
    const { name, salary } = req.body;

    const newEmployee = {
      id: currentId++,
      name,
      salary
    };

    employees.push(newEmployee);

    res.status(201).json(newEmployee);
  } catch (error) {
    return res.status(500).json({ message: "Something goes wrong" });
  }
};

// POST 2 (EL QUE TE FALTABA 🔥)
export const createEmployeeSimple = async (req, res) => {
  try {
    const { name } = req.body;

    const newEmployee = {
      id: currentId++,
      name,
      salary: 0
    };

    employees.push(newEmployee);

    res.status(201).json({
      message: "Empleado creado simple",
      data: newEmployee
    });
  } catch (error) {
    return res.status(500).json({ message: "Something goes wrong" });
  }
};

// UPDATE
export const updateEmployee = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, salary } = req.body;

    const employee = employees.find(e => e.id == id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    if (name) employee.name = name;
    if (salary) employee.salary = salary;

    res.json(employee);
  } catch (error) {
    return res.status(500).json({ message: "Something goes wrong" });
  }
};