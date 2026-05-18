const ExcelJS = require('exceljs');

/**
 * Genera un reporte Excel profesional de las facturas.
 * @param {Array} facturas - Lista de facturas de la base de datos.
 * @returns {Promise<Buffer>} - Buffer del archivo Excel generado.
 */
const generateExcelReport = async (facturas) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Reporte de Facturas');

  // Configuración de columnas
  worksheet.columns = [
    { header: 'Fecha', key: 'fecha', width: 15 },
    { header: 'Proveedor', key: 'proveedor', width: 30 },
    { header: 'Cédula', key: 'cedula', width: 20 },
    { header: 'Factura #', key: 'numeroFactura', width: 20 },
    { header: 'Descripción', key: 'descripcion', width: 40 },
    { header: 'Monto CRC', key: 'montoCRC', width: 15, style: { numFmt: '"₡"#,##0.00' } },
    { header: 'Estado', key: 'estado', width: 15 }
  ];

  // Encabezado profesional
  worksheet.insertRow(1, ['REPORTE DE FACTURAS - CAJA CHICA']);
  worksheet.mergeCells('A1:G1');
  const titleRow = worksheet.getRow(1);
  titleRow.font = { name: 'Arial', family: 4, size: 16, bold: true, color: { argb: 'FFFFFFFF' } };
  titleRow.alignment = { vertical: 'middle', horizontal: 'center' };
  titleRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF2C3E50' } };

  worksheet.insertRow(2, [`Fecha de generación: ${new Date().toLocaleDateString()}`]);
  worksheet.mergeCells('A2:G2');
  worksheet.getRow(2).alignment = { horizontal: 'center' };
  worksheet.insertRow(3, []); // Espacio

  // Estilo de encabezados de columna
  const headerRow = worksheet.getRow(4);
  headerRow.eachCell((cell) => {
    cell.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF34495E' } };
    cell.border = {
      top: { style: 'thin' },
      left: { style: 'thin' },
      bottom: { style: 'thin' },
      right: { style: 'thin' }
    };
  });

  // Agregar datos
  let totalMonto = 0;
  facturas.forEach((factura) => {
    const row = worksheet.addRow({
      fecha: new Date(factura.fecha).toLocaleDateString(),
      proveedor: factura.proveedor,
      cedula: factura.cedula,
      numeroFactura: factura.numeroFactura,
      descripcion: factura.descripcion,
      montoCRC: parseFloat(factura.montoCRC),
      estado: factura.estado
    });
    totalMonto += parseFloat(factura.montoCRC);

    // Color según estado
    const colorMap = {
      'APROBADA': 'FFD4EFDF', // Verde claro
      'REVISAR': 'FFF9E79F',  // Amarillo claro
      'ERROR': 'FFFDEDEC'     // Rojo claro
    };
    const rowColor = colorMap[factura.estado] || 'FFFFFFFF';
    row.eachCell((cell) => {
      cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: rowColor } };
      cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
      };
    });
  });

  // Cálculos finales
  worksheet.addRow([]);
  const lastRowIndex = worksheet.lastRow.number + 1;

  worksheet.getCell(`E${lastRowIndex}`).value = 'TOTAL GENERAL CRC:';
  worksheet.getCell(`E${lastRowIndex}`).font = { bold: true };
  worksheet.getCell(`F${lastRowIndex}`).value = totalMonto;
  worksheet.getCell(`F${lastRowIndex}`).font = { bold: true };
  worksheet.getCell(`F${lastRowIndex}`).numFmt = '"₡"#,##0.00';

  worksheet.getCell(`E${lastRowIndex + 1}`).value = 'ADELANTO:';
  worksheet.getCell(`F${lastRowIndex + 1}`).value = 0; // Por definir o pasar como param
  worksheet.getCell(`F${lastRowIndex + 1}`).numFmt = '"₡"#,##0.00';

  worksheet.getCell(`E${lastRowIndex + 2}`).value = 'SALDO LÍQUIDO:';
  worksheet.getCell(`E${lastRowIndex + 2}`).font = { bold: true };
  worksheet.getCell(`F${lastRowIndex + 2}`).formula = `F${lastRowIndex + 1}-F${lastRowIndex}`;
  worksheet.getCell(`F${lastRowIndex + 2}`).font = { bold: true };
  worksheet.getCell(`F${lastRowIndex + 3}`).numFmt = '"₡"#,##0.00';

  // Aplicar autofit aproximado
  worksheet.columns.forEach(column => {
    column.header = column.header; // trigger
  });

  return await workbook.xlsx.writeBuffer();
};

module.exports = {
  generateExcelReport
};
