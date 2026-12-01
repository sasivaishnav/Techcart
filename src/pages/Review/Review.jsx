import { useLocation, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../context/AuthContext";
import SimpleHeader from "../../components/Header/SimpleHeader";
import "./Review.css";

export default function Review() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { user } = useContext(AuthContext);

  const product = state?.product;

  const [rating, setRating] = useState(5);
  const [review, setReview] = useState("");

  if (!product) {
    return (
      <>
        <SimpleHeader />
        <h2 style={{ textAlign: "center", marginTop: "50px" }}>
          Product not found.
        </h2>
      </>
    );
  }

  const submitReview = async () => {
    console.log({
  product,
  product_id: product.product_id,
  id: product.id,
  user_id: user.id,
});
    const response = await fetch(
      "http://127.0.0.1:8000/reviews",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          product_id: product.product_id,
          user_id: user.id,
          username: user.username,
          rating,
          review,
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      alert(data.detail);
      return;
    }

    alert("Review submitted successfully.");

    navigate("/orders");
  };

  return (
    <>
      <SimpleHeader />

      <div className="review-container">
        <div
  style={{
    marginBottom: "20px",
  }}
>
  <button
  className="back-btn"
  onClick={() => navigate(-1)}
>
  ← Back
</button>
</div>

        <h1>Review Product</h1>

        <img
          src={product.image}
          alt={product.name}
          className="review-image"
        />

        <h2>{product.name}</h2>

        <label>Rating</label>

        <select
          value={rating}
          onChange={(e) =>
            setRating(Number(e.target.value))
          }
        >
          <option value={5}>★★★★★ (5)</option>
          <option value={4}>★★★★☆ (4)</option>
          <option value={3}>★★★☆☆ (3)</option>
          <option value={2}>★★☆☆☆ (2)</option>
          <option value={1}>★☆☆☆☆ (1)</option>
        </select>

        <label>Your Review</label>

        <textarea
          rows="6"
          value={review}
          onChange={(e) =>
            setReview(e.target.value)
          }
        />

        <button onClick={submitReview}>
          Submit Review
        </button>

      </div>
    </>
  );
}