require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3001;

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Quelque chose s'est mal passé!" });
});

app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur le port ${PORT}`);
});
