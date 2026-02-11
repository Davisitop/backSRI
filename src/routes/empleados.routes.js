const express = require('express');
const empleadoCtrl = require('../controllers/empleado.controller');

const router = express.Router();

/**
 * Rutas RESTful para Empleados
 */

// GET /api/empleados - Obtener todos los empleados
router.get('/', empleadoCtrl.getEmpleados);

// POST /api/empleados - Crear nuevo empleado
router.post('/', empleadoCtrl.createEmpleado);

// GET /api/empleados/:id - Obtener empleado por ID
router.get('/:id', empleadoCtrl.getEmpleado);

// PUT /api/empleados/:id - Actualizar empleado
router.put('/:id', empleadoCtrl.editEmpleado);

// DELETE /api/empleados/:id - Eliminar empleado
router.delete('/:id', empleadoCtrl.deleteEmpleado);

// GET /api/empleados/depto/:departamento - Obtener por departamento
router.get('/depto/:departamento', empleadoCtrl.getEmpleadosPorDepartamento);

module.exports = router;
