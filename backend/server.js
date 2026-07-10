require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT ;
if (!process.env.PORT) {
  console.log("il ya un probleme avec le port ");
}

// Gestion des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Quelque chose s'est mal passé!" });
});

app.listen(PORT, () => {
  console.log(`le srveur tourne  sur ${PORT}`);
});
