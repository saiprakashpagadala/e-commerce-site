import "./Home.css";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const products = [
    { id: 1, name: "Men's T-Shirt", price: 25, image: "/images/tshirt.jpg" },
    { id: 2, name: "Women's Jacket", price: 55, image: "/images/jacket.jpg" },
    { id: 3, name: "Smart Watch", price: 120, image: "/images/watch.jpg" },
    { id: 4, name: "Running Shoes", price: 80, image: "/images/shoes.jpg" },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Shop the Latest Trends</h1>
          <p>Discover the best fashion, electronics, and lifestyle products.</p>
          <button className="shop-now-btn">Shop Now</button>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
