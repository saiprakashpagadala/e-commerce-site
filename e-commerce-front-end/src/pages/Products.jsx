import "./Products.css";
import ProductCard from "../components/ProductCard";

function Products() {
  const products = [
    { id: 1, name: "Smartphone", price: 799, image: "https://via.placeholder.com/200" },
    { id: 2, name: "Headphones", price: 199, image: "https://via.placeholder.com/200" },
    { id: 3, name: "Sneakers", price: 99, image: "https://via.placeholder.com/200" },
    { id: 4, name: "Wrist Watch", price: 149, image: "https://via.placeholder.com/200" },
  ];

  return (
    <div className="products-container">
      <h1>🛍️ Our Products</h1>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}

export default Products;