import { useContext } from "react";
import { Link } from "react-router-dom";
import { WishlistContext } from "../../context/WishlistContext";
import { AuthContext } from "../../context/AuthContext";
import SimpleHeader from "../../components/Header/SimpleHeader";
import "./Wishlist.css";

export default function Wishlist() {
  const {
    wishlist,
    removeFromWishlist,
  } = useContext(WishlistContext);

  const { user } = useContext(AuthContext);

  if (user?.role === "admin") {
    return (
      <>
        <SimpleHeader />
        <div
          style={{
            textAlign: "center",
            marginTop: "80px",
          }}
        >
          <h2>
            Wishlist is only available for users.
          </h2>
        </div>
      </>
    );
  }

  return (
    <>
      <SimpleHeader />

      <div className="wishlist-container">

        <button
          onClick={() =>
            window.history.back()
          }
          className="back-btn"
        >
          ← Back
        </button>

        <h1>My Wishlist ❤️</h1>

        {wishlist.length === 0 ? (
          <div className="empty-wishlist">

            <h2>
              Your wishlist is empty
            </h2>

            <p>
              Save products to view
              them later.
            </p>

            <Link
              to="/"
              className="shop-btn"
            >
              Continue Shopping
            </Link>

          </div>
        ) : (
          <div className="wishlist-grid">

            {wishlist.map(
              (product) => (
                <div
                  className="wishlist-card"
                  key={product.id}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <h3>
                    {product.name}
                  </h3>

                  <p>
                    ₹
                    {Number(
                      product.price
                    ).toLocaleString(
                      "en-IN"
                    )}
                  </p>

                  <div className="wishlist-buttons">

                    <Link
                      to={`/product/${product.id}`}
                    >
                      <button className="view-btn">
                        View Product
                      </button>
                    </Link>

                    <button
                      className="remove-btn"
                      onClick={() =>
                        removeFromWishlist(
                          product.id
                        )
                      }
                    >
                      Remove
                    </button>

                  </div>

                </div>
              )
            )}

          </div>
        )}
      </div>
    </>
  );
}