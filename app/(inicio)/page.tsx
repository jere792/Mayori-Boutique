import Hero from "./hero/Hero";
import ProductGrid from "./productGrid/ProductGrid";
import About from "./about/About";

export default function Home() {
  return (
    <div className="container">
      <Hero />
      <ProductGrid />
      <About />
    </div>
  );
}