export default function ProductCard({ product, onClick }) {
  return (
    <div
      onClick={onClick}
      className="relative group bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:border-yellow-400 transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/20 cursor-pointer"
    >
      <div className="absolute top-4 left-4 z-10 bg-yellow-400 text-black px-3 py-1 rounded-full text-xs font-bold">
        BEST SELLER
      </div>

      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
        />
      </div>

      <div className="p-6">
        <h2 className="text-xl font-bold text-white">
          {product.name}
        </h2>

        <p className="text-yellow-400 mt-2">
          ★★★★★
        </p>

        <span className="inline-block mt-3 bg-zinc-800 text-yellow-400 px-3 py-1 rounded-full text-sm">
          {product.category}
        </span>

        <p className="text-2xl font-bold text-yellow-400 mt-4">
          {product.price}
        </p>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          className="mt-6 w-full border border-yellow-400 text-yellow-400 py-3 rounded-xl font-semibold hover:bg-yellow-400 hover:text-black transition"
        >
          Quick View
        </button>

        <button
          onClick={(e) => {
            e.stopPropagation();
            window.open(
              `https://wa.me/923224204334?text=Hi Glowra Elite, I want to order ${product.name}.`
            );
          }}
          className="mt-3 w-full bg-yellow-400 text-black py-3 rounded-xl font-semibold hover:bg-yellow-300 transition"
        >
          Order on WhatsApp
        </button>
      </div>
    </div>
  );
}