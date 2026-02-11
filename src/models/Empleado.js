const mongoose = require('mongoose');

const EmpleadoSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: [true, 'El nombre es requerido'],
      trim: true,
      minlength: [3, 'El nombre debe tener al menos 3 caracteres'],
      match: [/^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/, 'El nombre solo debe contener letras y espacios'],
    },
    email: {
      type: String,
      required: [true, 'El correo es requerido'],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@(gmail\.com|hotmail\.com)$/, 'El correo debe terminar en @gmail.com o @hotmail.com'],
    },
    cargo: {
      type: String,
      required: [true, 'El cargo es requerido'],
      enum: ['Gerente', 'Desarrollador', 'Diseñador', 'Analista', 'Administrativo', 'Soporte'],
    },
    departamento: {
      type: String,
      required: [true, 'El departamento es requerido'],
      enum: ['RRHH', 'TI', 'Ventas', 'Marketing', 'Operaciones', 'Finanzas'],
    },
    sueldo: {
      type: Number,
      required: [true, 'El sueldo es requerido'],
      min: [0, 'El sueldo no puede ser negativo'],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model('Empleado', EmpleadoSchema);
