import "./Cart.css";

function Cart() {
  const cartItems = [
    { id: 1, name: "Smartphone", price: 799, quantity: 1 },
    { id: 2, name: "Headphones", price: 199, quantity: 2 },
  ];

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-container">
      <h1>🛒 Your Cart</h1>
      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <table className="cart-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Price</th>
              <th>Quantity</th>
              <th>Total</th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map((item) => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>${item.price}</td>
                <td>{item.quantity}</td>
                <td>${item.price * item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <div className="cart-total">
        <h3>Total Amount: ${total}</h3>
        <button>Proceed to Checkout</button>
      </div>
    </div>
  );
}

export default Cart;