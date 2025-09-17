import mongoose from "mongoose";

const saintSchema = new mongoose.Schema({
  name: { type: String, required: true },
  feastDate: { type: String },   // optional
  description: { type: String },
  imageUrl: { type: String }     // URL of saint image
});

const Saint = mongoose.model("Saint", saintSchema);

export default Saint;
