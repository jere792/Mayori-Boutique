import Hero from "./hero/Hero";
import PromoBanner from "./promoBanner/PromoBanner";
import ProductGrid from "./productGrid/ProductGrid";
import About from "./about/About";
import Location from "./location/Location";

export default function Home() {
  return (
    <div className="container">
      <Hero />
      <PromoBanner />
      <ProductGrid />
      <Location />
      <About />
    </div>
  );
}