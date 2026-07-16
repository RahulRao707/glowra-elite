export default function Categories({ selected, setSelected }) {
  const categories = [
    "All",
    "Anime",
    "Gaming",
    "Movies",
    "Cars",
    "Sports",
    "Custom Design",
  ];

  return (
    <section className="py-20 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
          Shop by Category
        </h2>

        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelected(category)}
              className={`px-6 py-3 rounded-xl font-semibold transition ${
                selected === category
                  ? "bg-yellow-400 text-black"
                  : "bg-zinc-900 text-white hover:bg-yellow-400 hover:text-black"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}