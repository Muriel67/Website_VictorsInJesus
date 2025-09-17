import { useState, useEffect } from "react";

export default function SaintOfTheDay() {
  const [saint, setSaint] = useState(null);
  const [date, setDate] = useState(new Date());

  const fetchSaint = async (d) => {
    const day = d.toISOString().split("T")[0]; // format YYYY-MM-DD
    const res = await fetch(`http://localhost:5000/api/saints?date=${day}`);
    const data = await res.json();
    setSaint(data);
  };

  useEffect(() => {
    fetchSaint(date);
  }, [date]);

  if (!saint) return <p className="text-center text-gray-600">Loading...</p>;

  return (
    <div className="text-center">
      <div className="flex justify-between mb-4">
        <button
          onClick={() => setDate(new Date(date.setDate(date.getDate() - 1)))}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Prev
        </button>
        <button
          onClick={() => setDate(new Date(date.setDate(date.getDate() + 1)))}
          className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
        >
          Next
        </button>
      </div>

      <h2 className="text-xl font-bold">{saint.name}</h2>
      <img
        src={saint.image}
        alt={saint.name}
        className="mx-auto mt-2 w-48 h-48 object-cover rounded-full shadow-lg"
      />
      <p className="mt-2 text-gray-700">{saint.description}</p>
    </div>
  );
}
