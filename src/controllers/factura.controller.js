const mongoose = require('mongoose');
const Factura = require('../models/Factura');

const facturaCtrl = {};

/**
 * GET /api/facturas
 * Obtener todas las facturas
 */
facturaCtrl.getFacturas = async (req, res) => {
  try {
    const facturas = await Factura.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: 'Facturas obtenidas exitosamente',
      totalRegistros: facturas.length,
      data: facturas,
    });
  } catch (error) {
    console.error('Error al obtener facturas:', error);
    return res.status(500).json({
      success: false,
      message: 'Error al obtener facturas',
    });
  }
};

/**
 * POST /api/facturas
 * Crear una nueva factura
 */
facturaCtrl.createFactura = async (req, res) => {
  try {
    const { ruc, gasto, valor, descripcion } = req.body;

    if (!ruc || !gasto || valor === undefined) {
      return res.status(400).json({
        success: false,
        message: 'Todos los campos son requeridos: ruc, gasto, valor',
      });
    }

    const rucLimpio = String(ruc).trim();
    if (!/^\d{13}$/.test(rucLimpio)) {
      return res.status(400).json({
        success: false,
        message: 'El RUC debe contener 13 numeros',
      });
    }

    const valorNum = Number(valor);
    if (Number.isNaN(valorNum) || valorNum <= 0) {
      return res.status(400).json({
        success: false,
        message: 'El valor debe ser mayor a 0',
      });
    }

    const impuestoCalculado = Number((valorNum * 0.12).toFixed(2));

    const nuevaFactura = new Factura({
      ruc: rucLimpio,
      gasto: gasto.trim(),
      valor: valorNum,
      impuesto: impuestoCalculado,
      descripcion: descripcion ? String(descripcion).trim() : '',
    });

    const facturaGuardada = await nuevaFactura.save();

    return res.status(201).json({
      success: true,
      message: 'Factura creada exitosamente',
      data: facturaGuardada,
    });
  } catch (error) {
    console.error('Error al crear factura:', error);
    return res.status(500).json({
      success: false,
      message: 'Error al crear factura',
    });
  }
};

/**
 * DELETE /api/facturas/:id
 * Eliminar una factura
 */
facturaCtrl.deleteFactura = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'ID invalido',
      });
    }

    const facturaEliminada = await Factura.findByIdAndDelete(id);

    if (!facturaEliminada) {
      return res.status(404).json({
        success: false,
        message: 'Factura no encontrada',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Factura eliminada exitosamente',
      data: facturaEliminada,
    });
  } catch (error) {
    console.error('Error al eliminar factura:', error);
    return res.status(500).json({
      success: false,
      message: 'Error al eliminar factura',
    });
  }
};

module.exports = facturaCtrl;
