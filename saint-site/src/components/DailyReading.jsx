import { useState, useEffect } from "react";

export default function DailyReading() {
  const [reading, setReading] = useState(null);
  const [date, setDate] = useState(new Date());

  const fetchReading = async (d) => {
    const day = d.toISOString().split("T")[0];
    const res = await fetch(`http://localhost:5000/api/daily-readings?date=${day}`);
    const data = await res.json();
    setReading(data);
  };

  useEffect(() => {
    fetchReading(date);
  }, [date]);

  if (!reading) return <p className="text-center text-gray-600">Loading...</p>;

  return (
    <div className="text-center">
      <div className="flex justify-between mb-4">
        <button
          onClick={() => setDate(new Date(date.setDate(date.getDate() - 1)))}
          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
        >
          Prev
        </button>
        <button
          onClick={() => setDate(new Date(date.setDate(date.getDate() + 1)))}
          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
        >
          Next
        </button>
      </div>

      <h2 className="text-xl font-bold">{reading.title}</h2>
      <p className="mt-2 text-gray-700">{reading.content}</p>
    </div>
  );
}
