const fs = require('fs');
const path = require('path');
const Factura = require('../models/Factura');
const FacturaError = require('../models/FacturaError');
const pdfService = require('./pdfService');
const claudeService = require('./claudeService');
const validationService = require('./validationService');

const getAll = async () => {
  return await Factura.findAll({
    order: [['createdAt', 'DESC']]
  });
};

const getById = async (id) => {
  return await Factura.findByPk(id);
};

const create = async (facturaData) => {
  return await Factura.create(facturaData);
};

const deleteById = async (id) => {
  const factura = await Factura.findByPk(id);
  if (!factura) {
    throw new Error('Factura no encontrada');
  }
  await factura.destroy();
  return true;
};

/**
 * Procesa un archivo individual: extrae texto, analiza con IA y guarda en DB.
 */
const processFile = async (filePath, originalName) => {
  console.log(`Procesando archivo: ${originalName}`);
  try {
    // 1. Extraer texto
    const { texto, tieneTexto } = await pdfService.extractText(filePath);

    if (!tieneTexto) {
      const errorMsg = 'El PDF no contiene texto legible (posible imagen sin OCR)';
      await FacturaError.create({ archivo: originalName, motivo: errorMsg });
      return { success: false, error: errorMsg };
    }

    // 2. Analizar con Claude AI
    const aiData = await claudeService.analyzeInvoice(texto);

    // 3. Validar datos
    const validatedData = await validationService.validateInvoiceData(aiData, originalName);

    // 4. Guardar en MySQL
    const factura = await Factura.create(validatedData);

    return { success: true, data: factura };

  } catch (error) {
    console.error(`Error procesando ${originalName}:`, error);
    await FacturaError.create({
      archivo: originalName,
      motivo: error.message
    });
    return { success: false, error: error.message };
  }
};

/**
 * Procesa de forma masiva todos los archivos en un directorio.
 */
const processFolder = async (folderPath) => {
  const files = fs.readdirSync(folderPath);
  const pdfFiles = files.filter(f => f.toLowerCase().endsWith('.pdf'));

  const results = {
    total: pdfFiles.length,
    procesados: 0,
    fallidos: 0,
    detalles: []
  };

  for (const file of pdfFiles) {
    const filePath = path.join(folderPath, file);
    const result = await processFile(filePath, file);

    if (result.success) {
      results.procesados++;
    } else {
      results.fallidos++;
    }
    results.detalles.push({ archivo: file, success: result.success, error: result.error });
  }

  return results;
};

module.exports = {
  getAll,
  getById,
  create,
  deleteById,
  processFile,
  processFolder
};

