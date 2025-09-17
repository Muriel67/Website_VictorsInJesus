// src/services/readingService.js
import axios from "axios";

const API_URL = "http://localhost:5000/api/readings";

// Fetch all readings
export const getReadings = async () => {
  try {
    const res = await axios.get(API_URL);
    return res.data;
  } catch (err) {
    console.error("Error fetching readings:", err);
    return [];
  }
};

// Add a new reading
export const addReading = async (reading) => {
  try {
    const res = await axios.post(API_URL, reading);
    return res.data;
  } catch (err) {
    console.error("Error adding reading:", err);
    return null;
  }
};
