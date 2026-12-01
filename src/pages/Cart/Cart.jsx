import React, { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";
import SimpleHeader from "../../components/Header/SimpleHeader";

const Cart = () => {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const totalAmount = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your Cart is Empty</h2>

        <button
          className="continue-btn"
          onClick={() => navigate("/")}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="cart-container">

        <>
  <SimpleHeader />

  <div className="cart-container">

    {/* Your Cart UI */}

  </div>
</>

      <h1>Shopping Cart</h1>

      {cart.map((item) => (

        <div className="cart-item" key={item.id}>

          <img
            src={item.image}
            alt={item.name}
            className="cart-image"
          />

          <div className="cart-info">

            <h2>{item.name}</h2>

            <p className="price">
              ₹{item.price.toLocaleString()}
            </p>

            <div className="quantity-controls">

              <button
                onClick={() => decreaseQuantity(item.id)}
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() => increaseQuantity(item.id)}
              >
                +
              </button>

            </div>

            <p>
              <strong>
                Total :
              </strong>{" "}
              ₹{(item.price * item.quantity).toLocaleString()}
            </p>

            <button
              className="remove-btn"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>

          </div>

        </div>

      ))}

      <div className="cart-summary">

        <h2>
          Grand Total : ₹
          {totalAmount.toLocaleString()}
        </h2>

        <div className="buttons">

          <button
            className="continue-btn"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>

          <button
            className="checkout-btn"
            onClick={() => navigate("/checkout")}
          >
            Proceed To Checkout
          </button>

        </div>

      </div>

    </div>
  );
};

export default Cart;