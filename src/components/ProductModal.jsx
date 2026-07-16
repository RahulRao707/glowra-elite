export default function ProductModal({ product, onClose }) {
  if (!product) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-zinc-900 rounded-2xl max-w-4xl w-full overflow-hidden"
      >
        <div className="grid md:grid-cols-2">

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />

          <div className="p-8">

            <h2 className="text-4xl font-bold text-white">
              {product.name}
            </h2>

            <p className="text-yellow-400 text-3xl mt-4">
              {product.price}
            </p>

            <p className="text-zinc-400 mt-6">
              {product.description}
            </p>

            <p className="mt-6">
              <span className="text-yellow-400">
                Category:
              </span>{" "}
              {product.category}
            </p>

            <button
              onClick={() =>
                window.open(
                  `https://wa.me/923224204334?text=Hi Glowra Elite, I want to order ${product.name}.`
                )
              }
              className="mt-10 w-full bg-yellow-400 text-black py-4 rounded-xl font-bold hover:bg-yellow-300 transition"
            >
              Order on WhatsApp
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}