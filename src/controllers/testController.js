const sequelize = require('../config/database');

const testApi = (req, res) => {
  res.json({
    message: "API funcionando correctamente"
  });
};

const testDbConnection = async (req, res, next) => {
  try {
    await sequelize.authenticate();
    res.json({
      database: "Conectada correctamente"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  testApi,
  testDbConnection
};
