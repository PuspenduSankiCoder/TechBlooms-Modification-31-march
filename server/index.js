require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const morgan = require("morgan");

const Application = require("./models/Application");
const WorkshopEnrollment = require("./models/WorkshopEnrollment");
const ContactMessage = require("./models/ContactMessage");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("tiny"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "techblooms-api" });
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, error: "Missing required fields." });
    }
    const doc = await ContactMessage.create({ name, email, message });
    res.status(201).json({ ok: true, id: doc._id });
  } catch (err) {
    console.error("Contact error", err);
    res.status(500).json({ ok: false, error: "Server error." });
  }
});

app.post("/api/applications", async (req, res) => {
  try {
    const { name, email, domain, track } = req.body || {};
    if (!name || !email || !domain || !track) {
      return res.status(400).json({ ok: false, error: "Missing required fields." });
    }
    const doc = await Application.create({ name, email, domain, track });
    res.status(201).json({ ok: true, id: doc._id });
  } catch (err) {
    console.error("Application error", err);
    res.status(500).json({ ok: false, error: "Server error." });
  }
});

app.post("/api/workshops/enroll", async (req, res) => {
  try {
    const { name, email, workshop } = req.body || {};
    if (!name || !email || !workshop) {
      return res.status(400).json({ ok: false, error: "Missing required fields." });
    }
    const doc = await WorkshopEnrollment.create({ name, email, workshop });
    res.status(201).json({ ok: true, id: doc._id });
  } catch (err) {
    console.error("Workshop enroll error", err);
    res.status(500).json({ ok: false, error: "Server error." });
  }
});

const PORT = process.env.PORT || 5000;
const MONGO_URL = process.env.MONGO_URL || "mongodb://localhost:27017/techblooms";

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`API listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Mongo connection error", err);
    process.exit(1);
  });

