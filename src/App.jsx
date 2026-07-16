import { useState } from "react";
import ProductModal from "./components/ProductModal";
import SearchBar from "./components/SearchBar";
import products from "./data/products";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import Categories from "./components/Categories";
import ProductGrid from "./components/ProductGrid";
import About from "./components/About";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import CustomOrder from "./components/CustomOrder";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import ScrollTop from "./components/ScrollTop";

export default function App() {
  const [selected, setSelected] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [search, setSearch] = useState("");
  const filteredProducts = products.filter((product) => {
  const categoryMatch =
    selected === "All" || product.category === selected;

  const searchMatch = product.name
    .toLowerCase()
    .includes(search.toLowerCase());

  return categoryMatch && searchMatch;
});
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <Hero />
      <Stats />

      <Categories
        selected={selected}
        setSelected={setSelected}
      />
      <SearchBar
        search={search}
        setSearch={setSearch}
      />
      <ProductGrid
       products={filteredProducts}
       onProductClick={setSelectedProduct}
      />
      <CustomOrder />
      <Testimonials />
      <FAQ />
      <About />
      <Footer />
      <ProductModal
      product={selectedProduct}
      onClose={() =>
        setSelectedProduct(null)
      }
      />
      <ScrollTop />
      <WhatsAppButton />
    </div>
  );
}