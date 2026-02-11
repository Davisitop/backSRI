const mongoose = require('mongoose');

const FacturaSchema = new mongoose.Schema(
  {
    ruc: {
      type: String,
      required: [true, 'El RUC es requerido'],
      trim: true,
      minlength: [13, 'El RUC debe tener 13 digitos'],
      maxlength: [13, 'El RUC debe tener 13 digitos'],
      match: [/^\d{13}$/, 'El RUC debe contener solo numeros'],
    },
    gasto: {
      type: String,
      required: [true, 'El tipo de gasto es requerido'],
      trim: true,
    },
    valor: {
      type: Number,
      required: [true, 'El valor es requerido'],
      min: [0, 'El valor no puede ser negativo'],
    },
    impuesto: {
      type: Number,
      default: 0,
      min: [0, 'El impuesto no puede ser negativo'],
    },
    descripcion: {
      type: String,
      trim: true,
      default: '',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

module.exports = mongoose.model('Factura', FacturaSchema);
