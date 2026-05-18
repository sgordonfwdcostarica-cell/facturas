const express = require('express');
const cors = require('cors');
const errorHandler = require('./middlewares/errorHandler');
const testRoutes = require('./routes/testRoutes');
const facturaRoutes = require('./routes/facturaRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', testRoutes); // Includes /test and /db-test
app.use('/api/facturas', facturaRoutes);
app.use('/api/reportes', reportRoutes);


// Error Handling
app.use(errorHandler);

module.exports = app;
