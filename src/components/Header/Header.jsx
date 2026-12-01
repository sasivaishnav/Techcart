import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";
import { AuthContext } from "../../context/AuthContext";

import CartDropdown from "../CartDropdown/CartDropdown";

export default function Header() {
  const { cart } = useContext(CartContext);
  const { wishlist } = useContext(WishlistContext);
  const { user, logout } = useContext(AuthContext);

  const navigate = useNavigate();

  const [showCart, setShowCart] = useState(false);

  const token = localStorage.getItem("token");

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleLogout = () => {
    sessionStorage.removeItem("recentlyViewed");

    logout();
    navigate("/");
  };

  return (
    <header
      style={{
        background: "#1e293b",
        color: "white",
        padding: "14px 24px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      {/* Logo */}

      <Link
        to="/"
        style={{
          color: "white",
          textDecoration: "none",
          fontSize: "28px",
          fontWeight: "bold",
        }}
      >
        ShopzyKart
      </Link>

      {/* Navigation */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          position: "relative",
        }}
      >
        {/* Public Navigation */}

        {!token && (
          <>
            <Link
              to="/login"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Login
            </Link>

            <Link
              to="/signup"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              Sign Up
            </Link>
          </>
        )}

        {/* Logged In Navigation */}

        {token && (
          <>
            <Link
              to="/profile"
              style={{
                color: "white",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              👤 {user?.name}
            </Link>

            {user?.role === "admin" && (
              <>
                <button
                  onClick={() => navigate("/product-management")}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  Product Management
                </button>

                <button
                  onClick={() => navigate("/admin-orders")}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  Admin Orders
                </button>
              </>
            )}

            {user?.role === "user" && (
              <>
                {wishlist.length > 0 && (
  <Link
    to="/wishlist"
    style={{
      color: "white",
      textDecoration: "none",
    }}
  >
    Wishlist ({wishlist.length})
  </Link>
)}

{totalItems > 0 && (
  <button
    onClick={() => setShowCart(!showCart)}
    style={{
      padding: "8px 14px",
      borderRadius: "8px",
      border: "none",
      cursor: "pointer",
      fontWeight: "600",
    }}
  >
    Cart ({totalItems})
  </button>
)}

                <button
                  onClick={() => navigate("/orders")}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "8px",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: "600",
                  }}
                >
                  Orders
                </button>

                {showCart && <CartDropdown />}
              </>
            )}

            <button
              onClick={handleLogout}
              style={{
                background: "#dc2626",
                color: "white",
                border: "none",
                padding: "8px 14px",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </header>
  );
}