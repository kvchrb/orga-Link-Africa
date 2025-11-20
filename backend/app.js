const express = require('express');
const cors = require('cors');
const bestSellerRoutes = require('./routes/bestSellerRoutes');
const contactRoutes = require('./routes/contactRoutes');
const articleRoutes = require('./routes/articleRoutes');
const bureauxRoutes = require('./routes/bureauxRoutes');
const clientsRoutes = require('./routes/clientsRoutes');
const recentProductsRoutes = require('./routes/recentProductsRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Lightweight env debug (does not leak secrets)
// Expose both with and without '/api' prefix to be safe on Vercel
app.get('/api/_debug/env', (req, res) => {
  res.json({
    hasSupabaseUrl: Boolean(process.env.SUPABASE_URL),
    hasSupabaseAnonKey: Boolean(process.env.SUPABASE_ANON_KEY)
  });
});
app.get('/_debug/env', (req, res) => {
  res.json({
    hasSupabaseUrl: Boolean(process.env.SUPABASE_URL),
    hasSupabaseAnonKey: Boolean(process.env.SUPABASE_ANON_KEY)
  });
});

// Routes
// Mount routes under '/api/*' and also root-level equivalents
app.use('/api/best-sellers', bestSellerRoutes);
app.use('/api/contact-messages', contactRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/bureaux', bureauxRoutes);
app.use('/api/clients', clientsRoutes);
app.use('/api/recent-products', recentProductsRoutes);

app.use('/best-sellers', bestSellerRoutes);
app.use('/contact-messages', contactRoutes);
app.use('/articles', articleRoutes);
app.use('/bureaux', bureauxRoutes);
app.use('/clients', clientsRoutes);
app.use('/recent-products', recentProductsRoutes);
module.exports = app;
