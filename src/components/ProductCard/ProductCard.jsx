import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", {
        state: {
          from: "/",
        },
      });
      return;
    }

    addToCart(product);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      style={{
        textDecoration: "none",
        color: "inherit",
      }}
    >
      <div className="product-card">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />

        <div className="product-info">
          <p className="product-category">
            {product.category}
          </p>

          <h2 className="product-name">
            {product.name}
          </h2>

          <h3 className="product-price">
            ₹{Number(product.price).toLocaleString("en-IN")}
          </h3>

          <button
            className="add-cart-btn"
            onClick={handleAddToCart}
          >
            Add To Cart
          </button>
        </div>
      </div>
    </Link>
  );
}