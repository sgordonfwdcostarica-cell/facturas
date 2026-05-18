const Factura = require('../models/Factura');
const FacturaError = require('../models/FacturaError');

/**
 * Valida los datos de una factura y asigna estado y observaciones.
 * @param {Object} data - Datos extraídos por la IA.
 * @param {string} fileName - Nombre del archivo original.
 * @returns {Promise<Object>} - Datos validados y listos para guardar.
 */
const validateInvoiceData = async (data, fileName) => {
  let errors = [];
  let observations = data.observaciones || "";

  // 1. Campos obligatorios
  const requiredFields = ['fecha', 'proveedor', 'cedula', 'numeroFactura', 'montoCRC'];
  requiredFields.forEach(field => {
    if (!data[field] || data[field].toString().trim() === "") {
      errors.push(`Campo obligatorio faltante: ${field}`);
    }
  });

  // 2. Facturas duplicadas
  if (data.numeroFactura && data.proveedor) {
    const existing = await Factura.findOne({
      where: {
        numeroFactura: data.numeroFactura,
        proveedor: data.proveedor
      }
    });
    if (existing) {
      errors.push(`Factura posiblemente duplicada (#${data.numeroFactura} de ${data.proveedor})`);
    }
  }

  // 3. Montos inválidos
  const monto = parseFloat(data.montoCRC);
  if (isNaN(monto) || monto <= 0) {
    errors.push(`Monto inválido: ${data.montoCRC}`);
  }

  // 4. Fechas inválidas
  const fecha = new Date(data.fecha);
  if (isNaN(fecha.getTime())) {
    errors.push(`Fecha inválida: ${data.fecha}`);
  }

  // 5. Cédulas incompletas (Costa Rica: mín 9 dígitos)
  if (data.cedula && data.cedula.replace(/\D/g, '').length < 9) {
    errors.push(`Cédula incompleta o sospechosa: ${data.cedula}`);
  }

  // Determinar estado final
  let finalStatus = data.estado || 'REVISAR';
  
  if (errors.length > 0) {
    finalStatus = 'REVISAR';
    observations += " | Errores detectados: " + errors.join("; ");
    
    // Registrar en FacturaError si hay errores críticos
    await FacturaError.create({
      archivo: fileName,
      motivo: errors.join(", "),
      fecha: new Date()
    });
  }

  return {
    ...data,
    estado: finalStatus,
    observaciones: observations,
    archivoOriginal: fileName,
    montoCRC: isNaN(monto) ? 0 : monto
  };
};

module.exports = {
  validateInvoiceData
};
