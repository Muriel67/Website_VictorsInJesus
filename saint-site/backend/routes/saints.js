import express from "express";
import Saint from "../models/Saint.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const { date } = req.query; // optional: YYYY-MM-DD
  try {
    const saint = await Saint.findOne({ date }) || await Saint.findOne(); // fallback to today
    res.json(saint);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
