const fs = require('fs');
const pdfParse = require('pdf-parse');

const extractText = async (filePath) => {
  try {

    const dataBuffer = fs.readFileSync(filePath);

    const data = await pdfParse(dataBuffer);

    return {
      tieneTexto: data.text.trim().length > 0,
      texto: data.text
    };

  } catch (error) {
x 
    throw new Error(`Error al extraer texto del PDF: ${error.message}`);

  }
};

module.exports = {
  extractText
}; 

