export default function CustomOrder() {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold text-yellow-400">
          Design Your Own Neon Poster
        </h2>

        <p className="text-zinc-400 mt-6 text-lg">
          Have your own artwork, anime character, gaming logo, car, or personal
          design? We can turn it into a premium acrylic neon poster.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-12">

          <input
            placeholder="Your Name"
            className="bg-zinc-900 border border-zinc-700 rounded-xl p-4"
          />

          <input
            placeholder="WhatsApp Number"
            className="bg-zinc-900 border border-zinc-700 rounded-xl p-4"
          />

          <input
            placeholder="Preferred Size"
            className="bg-zinc-900 border border-zinc-700 rounded-xl p-4"
          />

          <input
            placeholder="Preferred Color"
            className="bg-zinc-900 border border-zinc-700 rounded-xl p-4"
          />

        </div>

        <textarea
          placeholder="Describe your custom design..."
          className="w-full mt-6 bg-zinc-900 border border-zinc-700 rounded-xl p-4 h-40"
        ></textarea>

        <button
          onClick={() =>
            window.open(
              "https://wa.me/923224204334?text=Hi Glowra Elite, I want to order a custom acrylic neon poster."
            )
          }
          className="mt-8 bg-yellow-400 text-black px-10 py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
        >
          Request Custom Design
        </button>

      </div>
    </section>
  );
}