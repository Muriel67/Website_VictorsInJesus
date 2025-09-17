export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-purple-700 via-indigo-600 to-blue-600 shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo / Title */}
        <h1 className="text-white text-2xl md:text-3xl font-bold tracking-wide hover:scale-105 transition transform">
          ✝️ Saint of the Day
        </h1>

        {/* Links */}
        <ul className="hidden md:flex space-x-8 text-white font-medium">
          <li>
            <a href="/" className="hover:text-yellow-300 transition">Home</a>
          </li>
          <li>
            <a href="/saint" className="hover:text-yellow-300 transition">Saint</a>
          </li>
          <li>
            <a href="/reading" className="hover:text-yellow-300 transition">Readings</a>
          </li>
          <li>
            <a href="/prayers" className="hover:text-yellow-300 transition">Prayers</a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white text-2xl focus:outline-none">
          ☰
        </button>
      </div>
    </nav>
  );
}
