import React, { useState } from "react";
import { Menu } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer">
          <img src="/logo.png" alt="Logo" className="h-10 w-10" />
          <span className="font-bold text-2xl text-indigo-700 hover:text-indigo-900 transition">
            Saints Daily
          </span>
        </div>
        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          <li className="hover:text-indigo-700 transition cursor-pointer">News</li>
          <li className="hover:text-indigo-700 transition cursor-pointer">Events</li>
          <li className="hover:text-indigo-700 transition cursor-pointer">Spiritual</li>
          <li className="hover:text-indigo-700 transition cursor-pointer">About</li>
        </ul>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <Menu size={28} onClick={() => setOpen(!open)} className="cursor-pointer" />
        </div>

        {open && (
          <ul className="absolute right-6 top-16 bg-white shadow-md rounded-lg w-40 flex flex-col text-gray-700 font-medium py-2 space-y-2 md:hidden">
            <li className="hover:text-indigo-700 transition cursor-pointer">News</li>
            <li className="hover:text-indigo-700 transition cursor-pointer">Events</li>
            <li className="hover:text-indigo-700 transition cursor-pointer">Spiritual</li>
            <li className="hover:text-indigo-700 transition cursor-pointer">About</li>
          </ul>
        )}
      </div>
    </nav>
  );
}
