const express = require('express');
const router = express.Router();
const facturaController = require('../controllers/facturaController');
const upload = require('../middlewares/uploadMiddleware');

router.get('/', facturaController.getFacturas);
router.get('/:id', facturaController.getFacturaById);
router.post('/', facturaController.createFactura);
router.delete('/:id', facturaController.deleteFactura);

// Bulk upload route (max 10 files at a time)
router.post('/upload', upload.array('files', 10), facturaController.uploadFacturas);

// Single file text extraction
router.post('/extract-text', upload.single('file'), facturaController.extractPdfText);

// Phase 6: Analyze text with AI
router.post('/analyze', facturaController.analyzeFactura);

// Phase 10: Process all files in uploads folder
router.post('/process-folder', facturaController.processFolder);

// Get processing errors
router.get('/logs/errors', facturaController.getFacturaErrors);

module.exports = router;

