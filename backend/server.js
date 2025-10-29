require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bestSellerRoutes = require('./routes/bestSellerRoutes');
const contactRoutes = require('./routes/contactRoutes');
const articleRoutes = require('./routes/articleRoutes');
const bureauxRoutes = require('./routes/bureauxRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/best-sellers', bestSellerRoutes);
app.use('/api/contact-messages', contactRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/bureaux', bureauxRoutes);

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Quelque chose s\'est mal passé!' });
});

app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur le port ${PORT}`);
});
