import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { FaShoppingCart, FaCheck } from "react-icons/fa";

import "./ProductCard.css";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setAdded(true);

    // Reset the button back to "Add to Cart" after 2 seconds
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3 className="product-name">{product.title}</h3>

      <div className="product-bottom">
        <p className="product-price">${product.price}</p>
        <button
          className={`add-cart-btn ${added ? "added" : ""}`}
          onClick={handleAddToCart}
          disabled={added}
        >
          {added ? (
            <>
              <FaCheck className="cart-icon" /> Added
            </>
          ) : (
            <>
              <FaShoppingCart className="cart-icon" /> Add to Cart
            </>
          )}
        </button>
      </div>
    </div>
  );
}
