import logo from "../assets/logo.png";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-black/70 backdrop-blur-xl border-b border-yellow-500/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Glowra Elite"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>
            <h1 className="text-2xl font-bold text-yellow-400">
              Glowra Elite
            </h1>

            <p className="text-xs text-zinc-400">
              Premium Acrylic Neon Posters
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm">

          <a href="#" className="text-white hover:text-yellow-400 transition">
            Home
          </a>

          <a href="#products" className="text-white hover:text-yellow-400 transition">
            Products
          </a>

          <a href="#about" className="text-white hover:text-yellow-400 transition">
            About
          </a>

          <a href="#contact" className="text-white hover:text-yellow-400 transition">
            Contact
          </a>

        </div>

        <div className="flex items-center gap-5">

          <a
            href="https://www.instagram.com/glowra_elite_"
            target="_blank"
            rel="noreferrer"
            className="text-white hover:text-pink-500 transition text-xl"
          >
            <FaInstagram />
          </a>

          <a
            href="https://wa.me/923224204334"
            target="_blank"
            rel="noreferrer"
            className="text-white hover:text-green-500 transition text-xl"
          >
            <FaWhatsapp />
          </a>

        </div>

      </div>
    </nav>
  );
}