import mongoose from "mongoose";

const dailyReadingSchema = new mongoose.Schema({
  title: { type: String, required: true },
  reading: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const DailyReading = mongoose.model("DailyReading", dailyReadingSchema);

export default DailyReading;
