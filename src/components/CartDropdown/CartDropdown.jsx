import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";

export default function CartDropdown() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useContext(CartContext);

  const navigate = useNavigate();
  
  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <div
      style={{
        position: "absolute",
        right: 0,
        top: "50px",
        width: "320px",
        background: "white",
        color: "black",
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        zIndex: 100,
      }}
    >
      <h3>Shopping Cart</h3>

      {cart.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              style={{
                borderBottom: "1px solid #ddd",
                marginBottom: "10px",
                paddingBottom: "10px",
              }}
            >
              <h4
                style={{
                  margin: "0 0 5px 0",
                }}
              >
                {item.name}
              </h4>

              <p
                style={{
                  margin: "5px 0",
                }}
              >
                ${item.price}
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginTop: "8px",
                }}
              >
                <button
                  onClick={() =>
                    decreaseQuantity(item.id)
                  }
                >
                  -
                </button>

                <span>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    increaseQuantity(item.id)
                  }
                >
                  +
                </button>
              </div>

              <button
                onClick={() =>
                  removeFromCart(item.id)
                }
                style={{
                  marginTop: "10px",
                }}
              >
                Remove
              </button>
            </div>
          ))}

          <h3
            style={{
              marginTop: "15px",
            }}
          >
            Total: ${totalPrice}
          </h3>

          <div
  style={{
    display: "flex",
    gap: "10px",
    marginTop: "15px",
  }}
>
  <button
    style={{
      flex: 1,
      padding: "12px",
      background: "#64748b",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
    }}
    onClick={() => navigate("/cart")}
  >
    View Cart
  </button>

  <button
    style={{
      flex: 1,
      padding: "12px",
      background: "#1e293b",
      color: "white",
      border: "none",
      borderRadius: "8px",
      cursor: "pointer",
      fontWeight: "bold",
    }}
    onClick={() => navigate("/checkout")}
  >
    Checkout
  </button>
</div>
        </>
      )}
    </div>
  );
}