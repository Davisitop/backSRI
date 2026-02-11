const Empleado = require('../models/Empleado');

/**
 * Controlador de Empleados
 * Métodos CRUD para gestionar empleados
 */
const empleadoCtrl = {};

/**
 * GET /api/empleados
 * Obtener todos los empleados
 */
empleadoCtrl.getEmpleados = async (req, res) => {
  try {
    const empleados = await Empleado.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: 'Empleados obtenidos exitosamente',
      totalRegistros: empleados.length,
      data: empleados,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Error al obtener empleados: ${error.message}`,
    });
  }
};

/**
 * POST /api/empleados
 * Crear un nuevo empleado
 */
empleadoCtrl.createEmpleado = async (req, res) => {
  try {
    const { nombre, email, cargo, departamento, sueldo } = req.body;

    // Validar campos requeridos
    if (!nombre || !email || !cargo || !departamento || !sueldo) {
      return res.status(400).json({
        success: false,
        message: 'Todos los campos son requeridos: nombre, email, cargo, departamento, sueldo',
      });
    }

    const nombreLimpio = nombre.trim();
    const emailLimpio = email.trim().toLowerCase();

    if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/.test(nombreLimpio)) {
      return res.status(400).json({
        success: false,
        message: 'El nombre solo debe contener letras y espacios',
      });
    }

    if (!/^[^\s@]+@(gmail\.com|hotmail\.com)$/.test(emailLimpio)) {
      return res.status(400).json({
        success: false,
        message: 'El correo debe terminar en @gmail.com o @hotmail.com',
      });
    }

    // Crear nuevo empleado
    const nuevoEmpleado = new Empleado({
      nombre: nombreLimpio,
      email: emailLimpio,
      cargo,
      departamento,
      sueldo: parseFloat(sueldo),
    });

    // Guardar en BD
    const empleadoGuardado = await nuevoEmpleado.save();

    res.status(201).json({
      success: true,
      message: 'Empleado creado exitosamente',
      data: empleadoGuardado,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: `Error al crear empleado: ${error.message}`,
    });
  }
};

/**
 * GET /api/empleados/:id
 * Obtener un empleado por ID
 */
empleadoCtrl.getEmpleado = async (req, res) => {
  try {
    const { id } = req.params;

    // Validar que el ID sea válido
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'ID de empleado inválido',
      });
    }

    const empleado = await Empleado.findById(id);

    if (!empleado) {
      return res.status(404).json({
        success: false,
        message: 'Empleado no encontrado',
      });
    }

    res.status(200).json({
      success: true,
      data: empleado,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Error al obtener empleado: ${error.message}`,
    });
  }
};

/**
 * PUT /api/empleados/:id
 * Actualizar un empleado por ID
 */
empleadoCtrl.editEmpleado = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, cargo, departamento, sueldo } = req.body;

    // Validar que el ID sea válido
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'ID de empleado inválido',
      });
    }

    // Construir objeto de actualización
    const empleadoActualizado = {};
    if (nombre) {
      const nombreLimpio = nombre.trim();
      if (!/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/.test(nombreLimpio)) {
        return res.status(400).json({
          success: false,
          message: 'El nombre solo debe contener letras y espacios',
        });
      }
      empleadoActualizado.nombre = nombreLimpio;
    }
    if (email) {
      const emailLimpio = email.trim().toLowerCase();
      if (!/^[^\s@]+@(gmail\.com|hotmail\.com)$/.test(emailLimpio)) {
        return res.status(400).json({
          success: false,
          message: 'El correo debe terminar en @gmail.com o @hotmail.com',
        });
      }
      empleadoActualizado.email = emailLimpio;
    }
    if (cargo) empleadoActualizado.cargo = cargo;
    if (departamento) empleadoActualizado.departamento = departamento;
    if (sueldo) empleadoActualizado.sueldo = parseFloat(sueldo);

    // Actualizar y devolver el documento actualizado
    const empleado = await Empleado.findByIdAndUpdate(
      id,
      { $set: empleadoActualizado },
      { new: true, runValidators: true }
    );

    if (!empleado) {
      return res.status(404).json({
        success: false,
        message: 'Empleado no encontrado',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Empleado actualizado exitosamente',
      data: empleado,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: `Error al actualizar empleado: ${error.message}`,
    });
  }
};

/**
 * DELETE /api/empleados/:id
 * Eliminar un empleado por ID
 */
empleadoCtrl.deleteEmpleado = async (req, res) => {
  try {
    const { id } = req.params;

    // Validar que el ID sea válido
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'ID de empleado inválido',
      });
    }

    const empleado = await Empleado.findByIdAndDelete(id);

    if (!empleado) {
      return res.status(404).json({
        success: false,
        message: 'Empleado no encontrado',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Empleado eliminado exitosamente',
      data: empleado,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Error al eliminar empleado: ${error.message}`,
    });
  }
};

/**
 * GET /api/empleados/depto/:departamento
 * Obtener empleados por departamento
 */
empleadoCtrl.getEmpleadosPorDepartamento = async (req, res) => {
  try {
    const { departamento } = req.params;

    const empleados = await Empleado.find({ departamento }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      departamento,
      totalRegistros: empleados.length,
      data: empleados,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: `Error al obtener empleados por departamento: ${error.message}`,
    });
  }
};

module.exports = empleadoCtrl;
