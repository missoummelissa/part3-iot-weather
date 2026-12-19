require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const readingRoutes = require("./routes/readingRoutes");
const fetchWeather = require("./utils/fetchWeather");
const Reading = require("./models/Reading");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI;

app.use(express.json());
app.use(express.static("public"));
app.use("/api", readingRoutes);

async function fetchAndStore() {
  const data = await fetchWeather();
  return Reading.create(data);
}

if (!MONGO_URI) {
  console.error("Erreur : MONGO_URI ou MONGODB_URI manquant dans .env");
  process.exit(1);
}

mongoose.connect(MONGO_URI)
  .then(() => console.log("Connecté à MongoDB avec succès"))
  .catch((err) => console.error("Erreur de connexion MongoDB:", err));

setInterval(async () => {
  try {
    await fetchAndStore();
    console.log("Nouvelle lecture automatique enregistrée.");
  } catch (err) {
    console.error("Erreur tâche périodique:", err.message);
  }
}, 60 * 60 * 1000);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});