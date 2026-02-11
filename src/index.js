require('dotenv').config();
const app = require('./app');
const connectDB = require('./database');

const PORT = process.env.PORT || 3000;

/**
 * Punto de entrada de la aplicación
 * Conecta a BD e inicia el servidor
 */

// Conectar a MongoDB
connectDB().then(() => {
  // Iniciar servidor
  const server = app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════╗
║   API Gestión de Empleados - MVC       ║
║   Servidor ejecutándose en puerto: ${PORT}   
║   Ambiente: ${process.env.NODE_ENV || 'development'}          
║   MongoDB: ✓ Conectado
╚════════════════════════════════════════╝
    `);
  });

  /**
   * Manejo de señales de terminación graceful
   */
  process.on('SIGTERM', () => {
    console.log('\n✓ SIGTERM recibido. Cerrando servidor...');
    server.close(() => {
      console.log('✓ Servidor cerrado');
      process.exit(0);
    });
  });

  process.on('SIGINT', () => {
    console.log('\n✓ SIGINT recibido. Cerrando servidor...');
    server.close(() => {
      console.log('✓ Servidor cerrado');
      process.exit(0);
    });
  });
}).catch((error) => {
  console.error('✗ Error fatal al conectar:', error.message);
  process.exit(1);
});
