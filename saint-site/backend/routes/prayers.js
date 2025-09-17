import express from "express";
import PrayerRequest from "../models/PrayerRequest.js";

const router = express.Router();

// GET all prayer requests (for admin)
router.get("/", async (req, res) => {
  try {
    const prayers = await PrayerRequest.find({});
    res.json(prayers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST new prayer request
router.post("/", async (req, res) => {
  const { name, email, request } = req.body;
  const newPrayer = new PrayerRequest({ name, email, request });

  try {
    const savedPrayer = await newPrayer.save();
    res.status(201).json(savedPrayer);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
