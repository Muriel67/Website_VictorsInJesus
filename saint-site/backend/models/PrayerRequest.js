import mongoose from "mongoose";

const prayerRequestSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },      // optional
  request: { type: String, required: true },
  date: { type: Date, default: Date.now }
});

const PrayerRequest = mongoose.model("PrayerRequest", prayerRequestSchema);

export default PrayerRequest;
