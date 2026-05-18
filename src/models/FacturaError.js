const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const FacturaError = sequelize.define('FacturaError', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  archivo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  motivo: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  fecha: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'facturas_error',
  timestamps: false
});

module.exports = FacturaError;
