const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const LogProceso = sequelize.define('LogProceso', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  tipo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  mensaje: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  fecha: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'logs_proceso',
  timestamps: false
});

module.exports = LogProceso;
