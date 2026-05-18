const facturaService = require('../services/facturaService');
const excelService = require('../services/excelService');

const getExcelReport = async (req, res, next) => {
  try {
    const facturas = await facturaService.getAll();
    const buffer = await excelService.generateExcelReport(facturas);

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    );
    res.setHeader(
      'Content-Disposition',
      'attachment; filename=Reporte_Facturas_Caja_Chica.xlsx'
    );

    res.send(buffer);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getExcelReport
};
