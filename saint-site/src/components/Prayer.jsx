import { useState } from "react";

export default function PrayerRequest() {
  const [name, setName] = useState("");
  const [request, setRequest] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/api/prayer-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, request }),
    });
    setName("");
    setRequest("");
    alert("🙏 Prayer request submitted!");
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4 text-indigo-700">Prayer Request</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
        />
        <textarea
          placeholder="Your Prayer Request"
          value={request}
          onChange={(e) => setRequest(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-400"
        />
        <button
          type="submit"
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
