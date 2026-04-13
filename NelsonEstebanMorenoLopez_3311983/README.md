# API REST Node.js + MySQL - Esteban Moreno

Esta es una API REST desarrollada con Node.js, Express y MySQL para la gestión de empleados.

## 🚀 Instalación

1. Clonar o descargar el proyecto
2. Instalar dependencias:

npm install

3. Ejecutar el servidor:

npm run dev

## 📌 Endpoints principales

### Obtener empleados
GET /api/employees

### Obtener un empleado por ID
GET /api/employees/:id

### Crear empleado
POST /api/employees

Body:
{
  "name": "Esteban",
  "salary": 2000
}

### Crear empleado simple
POST /api/employees-simple

Body:
{
  "name": "Esteban simple"
}

### Actualizar empleado
PUT /api/employees/:id

### Eliminar empleado
DELETE /api/employees/:id

## 🛠 Tecnologías usadas

- Node.js
- Express
- MySQL

## 👨‍💻 Autor

Esteban Moreno