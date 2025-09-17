import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import saintsRouter from "./routes/saints.js";
import readingsRouter from "./routes/readings.js";
import prayersRouter from "./routes/prayers.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/saintdb")
  .then(() => console.log("✅ MongoDB connected"))
  .catch(err => console.log(err));

// Routes
app.use("/api/saints", saintsRouter);
app.use("/api/readings", readingsRouter);
app.use("/api/prayers", prayersRouter);

// Start server
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
