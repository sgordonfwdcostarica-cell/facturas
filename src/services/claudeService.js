const Anthropic = require('@anthropic-ai/sdk');
require('dotenv').config();

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

/**
 * Analiza el texto de una factura usando Claude AI y devuelve un JSON estructurado.
 * @param {string} text - Texto extraído de la factura (OCR o PDF).
 * @returns {Promise<Object>} - Objeto JSON con los datos de la factura.
 */
const analyzeInvoice = async (text) => {
  if (!text || text.trim().length === 0) {
    throw new Error('El texto para analizar está vacío');
  }

  const prompt = `
Eres un experto en contabilidad de Costa Rica. Tu tarea es extraer información de facturas electrónicas o tickets de compra a partir de un texto obtenido mediante OCR o extracción directa de PDF.

Analiza el siguiente texto de una factura y devuelve estrictamente un objeto JSON con los campos detallados abajo. 

REGLAS CRÍTICAS:
1. El formato debe ser estrictamente JSON válido.
2. Si un dato no se encuentra, deja el campo como cadena vacía "".
3. La moneda es siempre CRC (Colones de Costa Rica).
4. El monto debe ser un número o cadena numérica (sin comas de miles, solo punto decimal si existe).
5. La fecha debe estar en formato YYYY-MM-DD.
6. El estado debe ser uno de: "APROBADA", "REVISAR", "ERROR". Asigna "REVISAR" si tienes dudas o faltan datos clave.
7. Las cédulas en Costa Rica suelen ser de tipo física (9 dígitos), jurídica (10 dígitos) o DIMEX/NITE. Trata de normalizarla.
8. Las facturas de Costa Rica suelen tener un número consecutivo largo.

Estructura requerida:
{
  "fecha": "YYYY-MM-DD",
  "proveedor": "Nombre del emisor",
  "cedula": "Cédula física o jurídica del emisor",
  "numeroFactura": "Número de factura o consecutivo",
  "descripcion": "Breve descripción general de la compra",
  "montoCRC": "Monto total en colones",
  "estado": "APROBADA | REVISAR | ERROR",
  "observaciones": "Cualquier detalle relevante o por qué se marcó para REVISAR"
}

Texto de la factura:
---
${text}
---
`;

  try {
    const msg = await anthropic.messages.create({
      model: "claude-3-haiku-20240307",
      max_tokens: 1000,
      temperature: 0,
      system: "Responde únicamente con el objeto JSON solicitado.",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const responseText = msg.content[0].text;
    
    // Intentar extraer el JSON si Claude añade texto extra (aunque el system prompt pide que no)
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('No se pudo encontrar un JSON válido en la respuesta de la IA');
    }

    const cleanedJson = JSON.parse(jsonMatch[0]);
    return cleanedJson;

  } catch (error) {
    console.error('Error en Claude AI Service:', error);
    throw new Error(`Fallo en el análisis de Claude: ${error.message}`);
  }
};

module.exports = {
  analyzeInvoice
};
