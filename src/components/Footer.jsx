export default function Footer() {
  return (
    <footer
     id="footer"
     className="bg-zinc-950 border-t border-zinc-800 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <h2 className="text-3xl font-bold text-yellow-400">
          Glowra Elite
        </h2>

        <p className="text-zinc-400 mt-4 max-w-xl">
          Premium acrylic neon posters crafted to transform your space with
          luxury lighting and unique artwork.
        </p>

        <div className="flex gap-8 mt-8">
          <a
            href="https://www.instagram.com/glowra_elite_"
            target="_blank"
            rel="noreferrer"
            className="text-white hover:text-yellow-400"
          >
            Instagram
          </a>

          <a
            href="https://wa.me/923224204334"
            target="_blank"
            rel="noreferrer"
            className="text-white hover:text-yellow-400"
          >
            WhatsApp
          </a>
        </div>

        <p className="text-zinc-500 mt-10 text-sm">
          © 2026 Glowra Elite. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}