const express = require('express');
const router = express.Router();
const facturaCtrl = require('../controllers/factura.controller');

// GET /api/facturas
router.get('/', facturaCtrl.getFacturas);

// POST /api/facturas
router.post('/', facturaCtrl.createFactura);

// DELETE /api/facturas/:id
router.delete('/:id', facturaCtrl.deleteFactura);

module.exports = router;
