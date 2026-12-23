import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import QRCode from "react-qr-code";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert2";
import confetti from "canvas-confetti";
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
  const [customerEmail, setCustomerEmail] = useState("");

  let totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  let totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );
  let platformFee = totalAmount * 0.05;
  let tax = totalAmount * 0.18;
  let hissa= totalAmount* 0.05;
  let finalAmount = totalAmount + platformFee + tax+hissa;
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

  const templateParams = {
    order_id: "ORDER123",
    orders: cartItems.map((item) => ({
      name: item.name,
      price: (item.price * item.quantity).toFixed(2),
      units: item.quantity,
    })),
    cost: {
      shipping: platformFee.toFixed(2),
      tax: tax.toFixed(2),
      cut: hissa.toFixed(2),
      total: finalAmount.toFixed(2),
    },
    email: customerEmail,
  };

  let handleCheckout = () => {
    if (!customerEmail.trim()) {
      alert("Please enter your Gmail address");
      return;
    }

    emailjs
      .send(
        "service_jyfunpg",
        "template_nfevwok",
        templateParams,
        "-ZuK_fpxCqkxIe53t",
      )
      .then(() => {
        Swal.fire({
          icon: "warning",

          title: " Order Placed!",
          text: `Your order has been placed successfully.\nOrder ID: ${12345}`,

          showConfirmButton: true,
          confirmButtonText: "Track Order",
          confirmButtonColor: "#2563eb",

          showCancelButton: true,
          cancelButtonText: "Close",
          cancelButtonColor: "#ef4444",

          timer: 3000,
          timerProgressBar: true,
        }).then(() => {
          const duration = 5 * 1000; // 5 seconds
          const end = Date.now() + duration;

          (function frame() {
            confetti({
              particleCount: 30,
              angle: 90, // straight up
              spread: 30,
              startVelocity: 20, // slower = float effect
              origin: { x: Math.random(), y: 1.2 }, // start below screen
              gravity: -0.3, // negative gravity = go up
              colors: ["#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF69B4"], // balloon-like colors
              shapes: ["circle"], // circle looks more like balloons
            });

            if (Date.now() < end) {
              requestAnimationFrame(frame);
            }
          })();
        });
      })
      .catch((error) => {
        console.error(error);
        alert(
          "❌ Email sending failed: " +
            (error?.text || error?.message || "Please try again"),
        );
      });
  };

  const notification = () => {
    Swal.fire({
      icon: "success",
      title: "🎉 Order Placed!",
      text: "Your order has been placed successfully.",
      confirmButtonText: "OK",
    }).then(() => {
      confetti({
        particleCount: 3000,
        spread: 120,
      });
    });
  };

  return (
    <div style={{ padding: "20px", textAlign: "left" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <h2>Your Cart ({totalItems})</h2>
        <button
          type="button"
          onClick={notification}
          style={{
            padding: "8px 16px",
            background: "#2563eb",
            color: "white",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Notify!
        </button>
      </div>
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
            <p style={{ marginBottom: "4px" }}>Subtotal: ₹{totalAmount.toFixed(2)}</p>
            <p style={{ marginBottom: "4px" }}>Platform Fee (5%): ₹{platformFee.toFixed(2)}</p>
            <p style={{ marginBottom: "8px" }}>Tax (18%): ₹{tax.toFixed(2)}</p>
            <h3>The total Amount: ₹{finalAmount.toFixed(2)}</h3>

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
                value={`upi://pay?pa=kanthib1234@okici&pn=Blinkitstores&am=${finalAmount.toFixed(2)}&cu=INR`}
                size={160}
              />
            </div>

            <div
              style={{
                marginTop: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                maxWidth: "360px",
              }}
            >
              <label
                htmlFor="customer-email"
                style={{ fontWeight: "600", fontSize: "14px" }}
              >
                📧 Enter your Gmail to receive order confirmation
              </label>
              <input
                id="customer-email"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                style={{
                  padding: "10px 12px",
                  border: "1px solid #ccc",
                  borderRadius: "6px",
                  fontSize: "14px",
                }}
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
                onClick={handleCheckout}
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
                ✅ Checkout & Send Email
              </button>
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
