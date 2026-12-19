require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const readingRoutes = require("./routes/readingRoutes");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

app.use(express.json());
app.use(express.static("public"));
app.use("/api", readingRoutes);

mongoose.connect(MONGO_URI)
  .then(() => console.log("Connecté à MongoDB avec succès"))
  .catch((err) => console.error("Erreur de connexion MongoDB:", err));

setInterval(async () => {
  try {
    await readingRoutes.fetchAndStore();
    console.log("Nouvelle lecture automatique enregistrée.");
  } catch (err) {
    console.error("Erreur tâche périodique:", err.message);
  }
}, 60 * 60 * 1000);

app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});