import express from "express";
import DailyReading from "../models/DailyReading.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { date } = req.query;
  try {
    const reading = await DailyReading.findOne({ date }) || await DailyReading.findOne();
    res.json(reading);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
