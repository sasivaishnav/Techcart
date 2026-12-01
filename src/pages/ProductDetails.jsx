import {
  useParams,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { CartContext } from "../context/CartContext";
import SimpleHeader from "../components/Header/SimpleHeader";

import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { WishlistContext } from "../context/WishlistContext";

export default function ProductDetails() {
  const { id } = useParams();

  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState(null);
  const [error, setError] = useState(false);

  const [reviews, setReviews] = useState([]);

  const { addToCart } = useContext(CartContext);
  const { user } = useContext(AuthContext);

const {
  addToWishlist,
  removeFromWishlist,
  isWishlisted,
} = useContext(WishlistContext);

  useEffect(() => {
  fetch("http://127.0.0.1:8000/products")
    .then((res) => res.json())
    .then((products) => {
      const selectedProduct = products.find(
        (item) => String(item.id) === String(id)
      );

      if (selectedProduct) {
        if (selectedProduct.features && typeof selectedProduct.features === "string") {
  selectedProduct.features = JSON.parse(selectedProduct.features);
}

if (selectedProduct.included && typeof selectedProduct.included === "string") {
  selectedProduct.included = JSON.parse(selectedProduct.included);
}


setProduct(selectedProduct);
      } else {
        setError(true);
      }
    })
    .catch(() => {
      setError(true);
    });
}, [id]);

useEffect(() => {
  fetch(`http://127.0.0.1:8000/products/${id}/reviews`)
    .then((res) => res.json())
    .then((data) => setReviews(data))
    .catch((err) => console.log(err));
}, [id]);

useEffect(() => {
  if (!product) return;

  let recent =
    JSON.parse(sessionStorage.getItem("recentlyViewed")) || [];

  // Remove duplicate product
  recent = recent.filter(
    (item) => item.id !== product.id
  );

  // Add current product to beginning
  recent.unshift(product);

  // Keep only latest 8 products
  recent = recent.slice(0, 8);

  sessionStorage.setItem(
  "recentlyViewed",
  JSON.stringify(recent)
);
}, [product]);
const handleAddToCart = () => {
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login", {
      state: {
        from: location.pathname,
      },
    });

    return;
  }

  addToCart(product);
};
const averageRating =
  reviews.length > 0
    ? (
        reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length
      ).toFixed(1)
    : 0;

  if (error) {
    return (
      <>
        <SimpleHeader />

        <h2
          style={{
            textAlign: "center",
            marginTop: "50px",
            color: "red",
          }}
        >
          Product Not Found
        </h2>
      </>
    );
  }

  if (!product) {
    return (
      <>
        <SimpleHeader />

        <h2
          style={{
            textAlign: "center",
            marginTop: "50px",
          }}
        >
          Loading...
        </h2>
      </>
    );
  }

  return (
    <>
      <SimpleHeader />

      <div
        style={{
          maxWidth: "1200px",
          margin: "40px auto",
          padding: "20px",
        }}
      >
        <button
          onClick={() => window.history.back()}
          style={{
            marginBottom: "20px",
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "600",
          }}
        >
          ← Back
        </button>

        <div
          style={{
            display: "flex",
            gap: "40px",
            flexWrap: "wrap",
          }}
        >
          {/* LEFT SIDE */}

          <div style={{ flex: 1 }}>
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "100%",
                maxWidth: "550px",
                height: "500px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />

            <div
  style={{
    display: "flex",
    gap: "15px",
    marginTop: "20px",
  }}
>
  {product.warranty && (
    <div
      style={{
        flex: 1,
        border: "1px solid #ddd",
        padding: "20px",
        textAlign: "center",
        borderRadius: "10px",
      }}
    >
      🛡️
      <br />
      1 Year Warranty
    </div>
  )}

  {product.freeShipping && (
    <div
      style={{
        flex: 1,
        border: "1px solid #ddd",
        padding: "20px",
        textAlign: "center",
        borderRadius: "10px",
      }}
    >
      🚚
      <br />
      Free Shipping
    </div>
  )}

  {product.returnAvailable && (
    <div
      style={{
        flex: 1,
        border: "1px solid #ddd",
        padding: "20px",
        textAlign: "center",
        borderRadius: "10px",
      }}
    >
      🔄
      <br />
      30-Day Returns
    </div>
  )}
</div>
          </div>
                    {/* RIGHT SIDE */}

          <div style={{ flex: 1 }}>
            <h1>{product.name}</h1>
            <p
  style={{
    color: "#f59e0b",
    fontSize: "18px",
    marginBottom: "20px",
  }}
>
  ⭐ {averageRating} ({reviews.length} Reviews)
</p>

            <h2
              style={{
                color: "#2563eb",
                fontSize: "40px",
              }}
            >
              ₹{Number(product.price).toLocaleString("en-IN")}
            </h2>

            <p
              style={{
                color: "#555",
                lineHeight: "1.8",
              }}
            >
              {product.description ||
                "No description available"}
            </p>

            <div
              style={{
                margin: "20px 0",
              }}
            >
              <strong>Brand:</strong>{" "}
              {product.brand || "-"}

              <br />

              <strong>Category:</strong>{" "}
              {product.category}

              <br />

              <strong>Colour:</strong>{" "}
              {product.color || "-"}
            </div>

            <div
              style={{
                marginBottom: "20px",
              }}
            >
              <strong>Availability:</strong>{" "}

              <span
                style={{
                  background: "#dcfce7",
                  color: "#166534",
                  padding: "5px 10px",
                  borderRadius: "20px",
                }}
              >
                {product.stock > 0
                  ? `In Stock (${product.stock})`
                  : "Out of Stock"}
              </span>
            </div>

            <div
  style={{
    display: "flex",
    gap: "15px",
    marginTop: "20px",
  }}
>
  <button
   onClick={handleAddToCart}
    style={{
      flex: 1,
      padding: "15px",
      background: "#1e293b",
      color: "white",
      border: "none",
      borderRadius: "10px",
      fontSize: "16px",
      cursor: "pointer",
      fontWeight: "600",
    }}
  >
    🛒 Add To Cart
  </button>

  {user?.role === "user" && (
  <button
    disabled={isWishlisted(product.id)}
    onClick={() => addToWishlist(product)}
    style={{
      flex: 1,
      padding: "15px",
      background: isWishlisted(product.id)
        ? "#9ca3af"
        : "#ec4899",
      color: "white",
      border: "none",
      borderRadius: "10px",
      fontSize: "16px",
      fontWeight: "600",
      cursor: isWishlisted(product.id)
        ? "not-allowed"
        : "pointer",
      opacity: isWishlisted(product.id)
        ? 0.7
        : 1,
    }}
  >
    {isWishlisted(product.id)
      ? "✓ Added to Wishlist"
      : "🤍 Add Wishlist"}
  </button>
)}
</div>

            {/* Specifications (Only Local Products) */}

            <>
              <div
                style={{
                  marginTop: "30px",
                  background: "#f8fafc",
                  padding: "25px",
                  borderRadius: "12px",
                }}
              >
                <h3>Specifications</h3>

                {/* Smartphone */}

                {product.category ===
                  "Smartphone" && (
                  <ul
                    style={{
                      lineHeight: "2",
                    }}
                  >
                    <li>
                      <strong>
                        Display Size:
                      </strong>{" "}
                      {product.displaySize}
                    </li>

                    <li>
                      <strong>
                        Display Type:
                      </strong>{" "}
                      {product.displayType}
                    </li>

                    <li>
                      <strong>
                        Storage:
                      </strong>{" "}
                      {product.storage}
                    </li>

                    <li>
                      <strong>RAM:</strong>{" "}
                      {product.ram}
                    </li>

                    <li>
                      <strong>
                        Processor:
                      </strong>{" "}
                      {product.processor}
                    </li>

                    <li>
                      <strong>
                        Rear Camera:
                      </strong>{" "}
                      {product.rearCamera}
                    </li>

                    <li>
                      <strong>
                        Front Camera:
                      </strong>{" "}
                      {product.frontCamera}
                    </li>

                    <li>
                      <strong>
                        Battery:
                      </strong>{" "}
                      {product.battery}
                    </li>

                    <li>
                      <strong>
                        Features
                      </strong>

                      <ul>
                        {(product.features ||
                          []).map(
                          (
                            feature,
                            index
                          ) => (
                            <li
                              key={index}
                            >
                              {feature}
                            </li>
                          )
                        )}
                      </ul>
                    </li>
                  </ul>
                )}

                {/* Laptop */}

                {product.category ===
                  "Laptop" && (
                  <ul
                    style={{
                      lineHeight: "2",
                    }}
                  >
                    <li>
                      <strong>
                        Screen Size:
                      </strong>{" "}
                      {product.screenSize}
                    </li>

                    <li>
                      <strong>
                        Display Quality:
                      </strong>{" "}
                      {product.displayQuality}
                    </li>

                    <li>
                      <strong>
                        Processor:
                      </strong>{" "}
                      {product.processor}
                    </li>

                    <li>
                      <strong>RAM:</strong>{" "}
                      {product.ram}
                    </li>

                    <li>
                      <strong>
                        Storage:
                      </strong>{" "}
                      {product.storage}
                    </li>

                    <li>
                      <strong>
                        Graphics:
                      </strong>{" "}
                      {product.graphics}
                    </li>

                    <li>
                      <strong>
                        Operating System:
                      </strong>{" "}
                      {product.os}
                    </li>

                    <li>
                      <strong>
                        Battery:
                      </strong>{" "}
                      {product.battery}
                    </li>

                    <li>
                      <strong>
                        Features
                      </strong>

                      <ul>
                        {(product.features ||
                          []).map(
                          (
                            feature,
                            index
                          ) => (
                            <li
                              key={index}
                            >
                              {feature}
                            </li>
                          )
                        )}
                      </ul>
                    </li>
                  </ul>
                )}

                {/* Audio */}
                                {product.category === "Audio" && (
                  <ul
                    style={{
                      lineHeight: "2",
                    }}
                  >
                    <li>
                      <strong>Bluetooth Version:</strong>{" "}
                      {product.bluetoothVersion}
                    </li>

                    <li>
                      <strong>Driver Size:</strong>{" "}
                      {product.driverSize}
                    </li>

                    <li>
                      <strong>Battery Life:</strong>{" "}
                      {product.batteryLife}
                    </li>

                    <li>
                      <strong>Ear Tip Size:</strong>{" "}
                      {product.earTipSize}
                    </li>

                    <li>
                      <strong>Water Resistance:</strong>{" "}
                      {product.waterResistance}
                    </li>

                    <li>
                      <strong>Features</strong>

                      <ul>
                        {(product.features || []).map(
                          (feature, index) => (
                            <li key={index}>
                              {feature}
                            </li>
                          )
                        )}
                      </ul>
                    </li>
                  </ul>
                )}
              </div>
            </>

            {/* Inside The Box (Only Local Products) */}

            {product.included &&
  product.included.length > 0 && (
                <div
                  style={{
                    marginTop: "20px",
                    background: "#f8fafc",
                    padding: "20px",
                    borderRadius: "10px",
                  }}
                >
                  <h3>Inside The Box</h3>

                  <ul>
                    {product.included.map(
                      (item, index) => (
                        <li key={index}>
                          {item}
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}
          </div>
        </div>
        {/* Customer Reviews */}

<div
  style={{
    marginTop: "50px",
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  }}
>
  <h2>
    ⭐ Customer Reviews ({reviews.length})
  </h2>

  {reviews.length === 0 ? (
    <p>No reviews yet.</p>
  ) : (
    reviews.map((review) => (
      <div
        key={review.id}
        style={{
          borderBottom: "1px solid #ddd",
          padding: "20px 0",
        }}
      >
        <h4>{review.username}</h4>

        <div
          style={{
            color: "#f59e0b",
            fontSize: "18px",
          }}
        >
          {"★".repeat(review.rating)}
          {"☆".repeat(5 - review.rating)}
        </div>

        <p>{review.review}</p>

        <small>
          {new Date(review.created_at).toLocaleDateString()}
        </small>
      </div>
    ))
  )}
</div>
      </div>
      
    </>
  );
}