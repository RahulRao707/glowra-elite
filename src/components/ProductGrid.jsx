import ProductCard from "./ProductCard";

export default function ProductGrid({ products, onProductClick }) {
  return (
    <section
      id="products"
      className="max-w-7xl mx-auto px-6 py-20"
    >
      <h2 className="text-4xl font-bold text-center text-yellow-400 mb-12">
        Featured Posters
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onClick={() => 
                onProductClick(product)}
          />
        ))}
      </div>
    </section>
  );
}