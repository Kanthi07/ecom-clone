import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";
import { toast } from "react-toastify";
import {
  clearCart,
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
} from "./CartSlice";

function Cart() {
  let cartItems = useSelector((globalState) => globalState.cart);
  let dispatch = useDispatch();
  let navigate = useNavigate();

  let totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  let totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  // let totalSavings = cartItems.reduce(
  //   (sum, item) =>
  //     sum + ((item.oldPrice ? item.oldPrice - item.price : 0) * item.quantity),
  //   0,
  // );

  const handleIncrement = (item) => {
    dispatch(incrementQuantity(item.name));
    toast.success(`${item.name} quantity increased`);
  };

  const handleDecrement = (item) => {
    dispatch(decrementQuantity(item.name));
    if (item.quantity === 1) {
      toast.error(`${item.name} removed from cart`);
    } else {
      toast.info(`${item.name} quantity decreased`);
    }
  };

  const handleRemove = (item) => {
    dispatch(removeFromCart(item));
    toast.error(`${item.name} removed from cart`);
  };

  const handleClearCart = () => {
    dispatch(clearCart());
    toast.warn("Cart cleared");
  };

  const handlePlaceOrder = () => {
    dispatch(clearCart());
    toast.success("Order placed successfully! Delivery in 10 minutes.");
  };

  return (
    <div style={{ padding: "20px", textAlign: "left" }}>
      <h2>Your Cart ({totalItems})</h2>
      {cartItems.length === 0 ? (
        <div style={{ marginTop: "12px" }}>
          <p>Your cart is empty.</p>
          {/* <button
            type="button"
            onClick={() => navigate("/veg")}
            style={{
              marginTop: "12px",
              padding: "8px 16px",
              background: "#168b43",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Browse Products
          </button> */}
        </div>
      ) : (
        <>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cartItems.map((item) => (
              <li
                key={item.name}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "12px",
                  flexWrap: "wrap",
                  padding: "12px 0",
                  borderBottom: "1px solid #eee",
                }}
              >
                <span>
                  {item.emoji} {item.name} — ₹{item.price} each
                </span>

                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <button
                      type="button"
                      onClick={() => handleDecrement(item)}
                      aria-label={`Decrease ${item.name} quantity`}
                      style={{
                        padding: "4px 10px",
                        border: "1px solid #168b43",
                        borderRadius: "4px",
                        background: "#e9f7ed",
                        color: "#168b43",
                        fontWeight: "bold",
                        cursor: "pointer",
                      }}
                    >
                      -
                    </button>
                    <span style={{ minWidth: "24px", textAlign: "center" }}>
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleIncrement(item)}
                      aria-label={`Increase ${item.name} quantity`}
                      style={{
                        padding: "4px 10px",
                        border: "1px solid #168b43",
                        borderRadius: "4px",
                        background: "#e9f7ed",
                        color: "#168b43",
                        fontWeight: "bold",
                        cursor: "pointer",
                      }}
                    >
                      +
                    </button>
                  </div>

                  <strong>₹{item.price * item.quantity}</strong>

                  <button
                    type="button"
                    onClick={() => handleRemove(item)}
                    style={{
                      padding: "6px 12px",
                      border: "1px solid #d35436",
                      borderRadius: "6px",
                      background: "#fff0e9",
                      color: "#d35436",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: "16px" }}>
            {/* {totalSavings > 0 && (
              <p style={{ color: "#168b43", marginBottom: "6px" }}>
                You save ₹{totalSavings} on this order!
              </p>
            )} */}
            <h3>The total Amount: ₹{totalAmount}</h3>

            <div
              style={{
                marginTop: "16px",
                padding: "16px",
                background: "white",
                borderRadius: "10px",
                border: "1px solid #eee",
                display: "inline-block",
                textAlign: "center",
              }}
            >
              <p style={{ marginBottom: "10px", fontWeight: "bold", color: "#222" }}>
                Scan to Pay via UPI
              </p>
              <QRCode
                value={`upi://pay?pa=kanthib1234@okici&pn=Blinkitstores&am=${totalAmount.toFixed(2)}&cu=INR`}
                size={160}
              />
            </div>

            <div style={{ display: "flex", gap: "12px", marginTop: "14px", flexWrap: "wrap" }}>
              {/* <button
                type="button"
                onClick={handlePlaceOrder}
                style={{
                  padding: "10px 20px",
                  background: "#168b43",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Place Order
              </button> */}
              <button
                type="button"
                onClick={handleClearCart}
                style={{
                  padding: "10px 20px",
                  background: "white",
                  color: "#d35436",
                  border: "1px solid #d35436",
                  borderRadius: "6px",
                  cursor: "pointer",
                  fontWeight: "bold",
                }}
              >
                Clear Cart
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
