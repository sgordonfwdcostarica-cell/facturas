require('dotenv').config();

const express = require('express');
const cors = require('cors');

const sequelize = require('./config/database');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/test', (req, res) => {
  res.json({
    message: 'API funcionando correctamente'
  });
});

app.get('/api/db-test', async (req, res) => {
  try {
    await sequelize.authenticate();

    res.json({
      database: 'Conectada correctamente'
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      database: 'Error de conexión',
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {

    await sequelize.authenticate();

    console.log('Database connected');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {

    console.error('Unable to connect to the database:', error);

  }
};

startServer();