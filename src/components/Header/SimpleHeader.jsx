import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";

export default function SimpleHeader() {
  const { user, logout } =
    useContext(AuthContext);

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header
      style={{
        background: "#1e293b",
        color: "white",
        padding: "16px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      {/* Company Name */}

      <Link
        to="/"
        style={{
          textDecoration: "none",
          color: "white",
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "30px",
          }}
        >
          ShopzyKart
        </h1>
      </Link>

      {/* Right Side */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
        }}
      >
        {/* Welcome */}

        <span
          style={{
            fontWeight: "600",
          }}
        >
          Welcome,
          {" "}
          {user?.name}
        </span>

        {/* Profile */}

        <Link
          to="/profile"
          style={{
            textDecoration: "none",
            color: "white",
            fontWeight: "600",
          }}
        >
          Profile
        </Link>

        {/* Admin Only */}

        {user?.role === "admin" && (
          <Link
            to="/product-management"
            style={{
              textDecoration: "none",
              color: "white",
              fontWeight: "600",
            }}
          >
            Product Management
          </Link>
        )}

        {/* Logout */}

        <button
          onClick={handleLogout}
          style={{
            background: "#dc2626",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
}