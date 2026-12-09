import { useSelector } from "react-redux";

function Cart() {
  let cartItems = useSelector((globalState) => globalState.cart);
  let totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <div style={{ padding: "20px", textAlign: "left" }}>
      <h2>Your Cart ({cartItems.length})</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cartItems.map((item) => (
              <li
                key={item.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "10px 0",
                  borderBottom: "1px solid #eee",
                }}
              >
                <span>
                  {item.emoji} {item.name} (x{item.quantity})
                </span>
                <strong>₹{item.price * item.quantity}</strong>
              </li>
            ))}
          </ul>
          <h3 style={{ marginTop: "16px" }}>Total: ₹{totalPrice}</h3>
        </>
      )}
    </div>
  );
}

export default Cart;
