const express = require('express');
const cors = require('cors');
const bestSellerRoutes = require('./routes/bestSellerRoutes');
const contactRoutes = require('./routes/contactRoutes');
const articleRoutes = require('./routes/articleRoutes');
const bureauxRoutes = require('./routes/bureauxRoutes');
const clientsRoutes = require('./routes/clientsRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/best-sellers', bestSellerRoutes);
app.use('/api/contact-messages', contactRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/bureaux', bureauxRoutes);
app.use('/api/clients', clientsRoutes);

module.exports = app;
