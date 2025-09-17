import { Facebook, Instagram, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-700 text-white mt-12">
      <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center">
        
        {/* Copyright */}
        <p className="text-sm md:text-base">&copy; 2025 Victor In Jesus. All rights reserved.</p>

        {/* Social Media Links */}
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a
            href="https://www.facebook.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition"
          >
            <Facebook size={24} />
          </a>

          <a
            href="https://www.instagram.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition"
          >
            <Instagram size={24} />
          </a>

          <a
            href="https://www.youtube.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-yellow-300 transition"
          >
            <Youtube size={24} />
          </a>
        </div>
      </div>
    </footer>
  );
}
