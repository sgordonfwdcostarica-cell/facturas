const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Factura = sequelize.define('Factura', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fecha: {
    type: DataTypes.DATE,
    allowNull: false
  },
  proveedor: {
    type: DataTypes.STRING,
    allowNull: false
  },
  cedula: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true
    }
  },
  numeroFactura: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  montoCRC: {
    type: DataTypes.DECIMAL(15, 2),
    allowNull: false,
    validate: {
      isDecimal: true,
      min: 0
    }
  },
  estado: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue: 'REVISAR',
    validate: {
      isIn: [['APROBADA', 'REVISAR', 'ERROR', 'PENDIENTE']]
    }
  },
  observaciones: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  archivoOriginal: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'facturas',
  timestamps: true
});

module.exports = Factura;
