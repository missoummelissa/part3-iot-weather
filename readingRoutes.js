const express = require("express");
const router = express.Router();
const Reading = require("../models/Reading");
const fetchWeather = require("../utils/fetchWeather");

async function fetchAndStore() {
  const data = await fetchWeather();
  const newReading = new Reading(data);
  await newReading.save();
  return newReading;
}

// POST /readings/fetch-now
router.post("/readings/fetch-now", async (req, res) => {
  try {
    const reading = await fetchAndStore();
    res.status(201).json(reading);
  } catch (error) {
    res.status(500).json({ error: "Erreur lors de la récupération météo" });
  }
});

// GET /readings/current
router.get("/readings/current", async (req, res) => {
  try {
    const latest = await Reading.findOne().sort({ timestamp: -1 });
    res.json(latest);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /readings/last24
router.get("/readings/last24", async (req, res) => {
  try {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const readings = await Reading.find({ timestamp: { $gte: since } }).sort({ timestamp: -1 });
    res.json(readings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /readings
router.get("/readings", async (req, res) => {
  try {
    const readings = await Reading.find().sort({ timestamp: -1 });
    res.json(readings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE /readings/:id
router.delete("/readings/:id", async (req, res) => {
  try {
    await Reading.findByIdAndDelete(req.params.id);
    res.json({ message: "Lecture supprimée" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
module.exports.fetchAndStore = fetchAndStore;