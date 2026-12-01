import { useContext, useState } from "react";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";
import SimpleHeader from "../../components/Header/SimpleHeader";

export default function Checkout() {
  const { cart, clearCart } = useContext(CartContext);

  const navigate = useNavigate();

  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (address.trim() === "") {
      alert("Please enter delivery address.");
      return;
    }

    const orderData = {
      user_id: 1, // Replace with logged-in user's id later
      payment_method: paymentMethod,
      delivery_address: address,
      items: cart.map((item) => ({
        product_id: item.id,
        quantity: item.quantity,
      })),
    };

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/place-order",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(orderData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail);
      }

      alert(data.message);

      clearCart();

      navigate("/orders");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
  <>
    <SimpleHeader />

    <div className="checkout-container">

      <button
        className="back-btn"
        onClick={() => window.history.back()}
      >
        ← Back
      </button>

      <h1>Checkout</h1>

      <div className="checkout-grid">

        {/* LEFT */}

        <div className="checkout-left">

          <div className="checkout-card">

            <h2>Delivery Address</h2>

            <textarea
              value={address}
              onChange={(e) =>
                setAddress(e.target.value)
              }
              placeholder="Enter your complete delivery address"
            />

          </div>

          <div className="checkout-card">

            <h2>Payment Method</h2>

            <select
              value={paymentMethod}
              onChange={(e) =>
                setPaymentMethod(e.target.value)
              }
            >
              <option>Cash on Delivery</option>
              <option>Credit Card</option>
              <option>Debit Card</option>
              <option>UPI</option>
            </select>

          </div>

        </div>

        {/* RIGHT */}

        <div className="checkout-right">

          <div className="checkout-card">

            <h2>Order Summary</h2>

            {cart.map((item) => (

              <div
                className="summary-item"
                key={item.id}
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>

                  <h3>{item.name}</h3>

                  <p>
                    Qty : {item.quantity}
                  </p>

                  <p>
                    ₹
                    {Number(item.price).toLocaleString(
                      "en-IN"
                    )}
                  </p>

                </div>

              </div>

            ))}

            <hr />

            <div className="total-section">

              <h2>
                Total
              </h2>

              <h2>
                ₹
                {totalAmount.toLocaleString("en-IN")}
              </h2>

            </div>

            <button
              className="place-order-btn"
              onClick={placeOrder}
            >
              Place Order
            </button>

          </div>

        </div>

      </div>

    </div>
  </>
);
}