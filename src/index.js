require('dotenv').config();
const app = require('./app');
const sequelize = require('./config/database');

// Import models to ensure they are registered with Sequelize before sync
require('./models/Factura');
require('./models/LogProceso');
require('./models/FacturaError');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Authenticate connection
    await sequelize.authenticate();
    console.log('Database connection stable.');

    // Sync models - "Migrations automáticas"
    // Using alter: true to update schema if models change
    await sequelize.sync({ alter: true }); 
    console.log('Models synchronized with database.');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
};

startServer();