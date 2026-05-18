const facturaService = require('../services/facturaService');
const pdfService = require('../services/pdfService');

const getFacturas = async (req, res, next) => {
  try {
    const facturas = await facturaService.getAll();
    res.json(facturas);
  } catch (error) {
    next(error);
  }
};

const getFacturaById = async (req, res, next) => {
  try {
    const factura = await facturaService.getById(req.params.id);
    if (!factura) {
      return res.status(404).json({ message: 'Factura no encontrada' });
    }
    res.json(factura);
  } catch (error) {
    next(error);
  }
};

const createFactura = async (req, res, next) => {
  try {
    const nuevaFactura = await facturaService.create(req.body);
    res.status(201).json(nuevaFactura);
  } catch (error) {
    next(error);
  }
};

const deleteFactura = async (req, res, next) => {
  try {
    await facturaService.deleteById(req.params.id);
    res.json({ message: 'Factura eliminada correctamente' });
  } catch (error) {
    next(error);
  }
};

const uploadFacturas = async (req, res, next) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ message: 'No se subieron archivos' });
    }

    const archivosProcesados = req.files.map(file => ({
      originalName: file.originalname,
      storedName: file.filename,
      size: file.size,
      path: file.path
    }));

    res.status(201).json({
      message: 'Archivos subidos correctamente',
      count: archivosProcesados.length,
      files: archivosProcesados
    });
  } catch (error) {
    next(error);
  }
};

const extractPdfText = async (req, res, next) => {
  try {
    // Check if we received a file (single upload)
    const file = req.file;
    if (!file) {
      return res.status(400).json({ message: 'No se subió ningún archivo PDF' });
    }

    const extraction = await pdfService.extractText(file.path);

    res.json({
      nombreArchivo: file.originalname,
      textoExtraido: extraction.text,
      tieneTexto: extraction.tieneTexto,
      paginas: extraction.numpages
    });
  } catch (error) {
    next(error);
  }
};

const claudeService = require('../services/claudeService');
const FacturaError = require('../models/FacturaError');
const path = require('path');

const analyzeFactura = async (req, res, next) => {
  try {
    const { texto, nombreArchivo } = req.body;
    if (!texto) {
      return res.status(400).json({ message: 'El texto es requerido para el análisis' });
    }

    const result = await claudeService.analyzeInvoice(texto);
    res.json(result);
  } catch (error) {
    next(error);
  }
};

const processFolder = async (req, res, next) => {
  try {
    const uploadsDir = path.join(__dirname, '../../uploads');
    const results = await facturaService.processFolder(uploadsDir);
    res.json(results);
  } catch (error) {
    next(error);
  }
};

const getFacturaErrors = async (req, res, next) => {
  try {
    const errors = await FacturaError.findAll({
      order: [['fecha', 'DESC']]
    });
    res.json(errors);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFacturas,
  getFacturaById,
  createFactura,
  deleteFactura,
  uploadFacturas,
  extractPdfText,
  analyzeFactura,
  processFolder,
  getFacturaErrors
};

