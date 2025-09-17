import express from "express";
import cors from "cors";
import connectDB from "./db.js";
import Saint from "./models/Saint.js";
import Reading from "./models/Reading.js";
import PrayerRequest from "./models/PrayerRequest.js";

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB
connectDB();

// ✅ API Routes

// Saint of the Day
app.get("/api/saint/:date", async (req, res) => {
  const saint = await Saint.findOne({ date: req.params.date });
  saint ? res.json(saint) : res.status(404).json({ message: "No saint found" });
});

// Daily Reading
app.get("/api/reading/:date", async (req, res) => {
  const reading = await Reading.findOne({ date: req.params.date });
  reading ? res.json(reading) : res.status(404).json({ message: "No reading found" });
});

// Submit Prayer Request
app.post("/api/prayer-request", async (req, res) => {
  const { name, email, request } = req.body;
  const prayer = new PrayerRequest({ name, email, request });
  await prayer.save();
  res.json({ message: "Prayer request submitted" });
});

// Start server
app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});
