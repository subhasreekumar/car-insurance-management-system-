const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const policyRoutes = require('./routes/policyRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());

connectDB(); // Connect to the database

app.use('/api/policies', policyRoutes);
app.use(errorHandler); // Use error handler middleware

module.exports = app;
