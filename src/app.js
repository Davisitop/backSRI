const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const app = express();

/**
 * Configuración de Middleware
 */

// CORS
const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200,
};

app.use(cors(corsOptions));

// Logging HTTP
app.use(morgan('dev'));

// Body Parser
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

/**
 * Rutas API
 */

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Gestión de Empleados',
    version: '1.0.0',
    endpoints: {
      empleados: '/api/empleados',
      facturas: '/api/facturas',
      documentacion: '/api/docs',
    },
  });
});

// Ruta de salud
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Servidor en línea',
    timestamp: new Date().toISOString(),
  });
});

// Rutas de empleados
app.use('/api/empleados', require('./routes/empleados.routes'));

// Rutas de facturas
app.use('/api/facturas', require('./routes/facturas.routes'));

/**
 * Manejo de errores 404
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint no encontrado',
    path: req.path,
    method: req.method,
  });
});

/**
 * Middleware de manejo de errores global
 */
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
});

module.exports = app;
