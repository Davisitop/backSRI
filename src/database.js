const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mean-empleados';
    
    const connection = await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`✓ BD conectada en: ${connection.connection.host}`);
    return connection;
  } catch (error) {
    console.error(`✗ Error conectando a BD: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
