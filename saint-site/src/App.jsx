import Navbar from "./components/Navbar";
import SaintOfTheDay from "./components/SaintOfTheDay";
import DailyReading from "./components/DailyReading";
import PrayerRequest from "./components/PrayerRequest";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-purple-100">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-10">
          {/* Saint of the Day */}
          <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition p-6">
            <h2 className="text-2xl font-bold text-purple-700 mb-4">🌟 Saint of the Day</h2>
            <SaintOfTheDay />
          </div>

          {/* Daily Reading */}
          <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition p-6">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">📖 Daily Reading</h2>
            <DailyReading />
          </div>
        </div>

        {/* Prayer Request */}
        <div className="mt-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl shadow-xl text-white p-8 text-center">
          <h2 className="text-3xl font-semibold mb-4">🙏 Prayer Requests</h2>
          <p className="mb-6 text-lg">Share your intentions with us</p>
          <div className="bg-white rounded-xl p-6 text-black">
            <PrayerRequest />
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
