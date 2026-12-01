import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import SimpleHeader from "../../components/Header/SimpleHeader";
import "./Orders.css";
import { AuthContext } from "../../context/AuthContext";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const steps = [
    "Booked",
    "Packed",
    "Dispatched",
    "Transit",
    "Out For Delivery",
    "Delivered",
  ];

  useEffect(() => {
  if (user?.id) {
    loadOrders();
  }
}, [user]);

  const loadOrders = async () => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/orders/${user.id}`);
      const data = await response.json();
      setOrders(data);
    } catch (err) {
      console.log(err);
    }
  };

  const cancelOrder = async (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    try {
      const response = await fetch(
        `http://127.0.0.1:8000/orders/${orderId}/cancel`,
        {
          method: "PUT",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.detail);
        return;
      }

      alert(data.message);
      loadOrders();
    } catch (err) {
      console.log(err);
      alert("Something went wrong.");
    }
  };

  return (
    <>
      <SimpleHeader />

      <div className="orders-container">
        <button className="back-btn" onClick={() => navigate("/")}>
          ← Back
        </button>

        <h1>My Orders</h1>

        {orders.length === 0 ? (
          <div className="empty-orders">
            <h2>No Orders Found</h2>
          </div>
        ) : (
          orders.map((order) => {
            const currentIndex = steps.indexOf(order.status);

            return (
              <div className="order-card" key={order.id}>
                <div className="order-header">
                  <div>
                    <h2>Order #{order.id}</h2>

                    <p>
                      <strong>Payment :</strong> {order.payment_method}
                    </p>

                    <p>
                      <strong>Address :</strong> {order.delivery_address}
                    </p>
                  </div>

                  <h2>
                    ₹
                    {Number(order.total_amount).toLocaleString("en-IN")}
                  </h2>
                </div>

                <hr />

                {order.items.map((item) => (
                  <div className="order-item" key={item.product_id}>
                    <img src={item.image} alt={item.name} />

                    <div>
                      <h3>{item.name}</h3>

                      <p>Quantity : {item.quantity}</p>
                      {order.status === "Delivered" && (
  <button
    className="review-btn"
    onClick={() =>
      navigate("/review", {
        state: {
          product: item,
        },
      })
    }
  >
    ⭐ Review Product
  </button>
)}

                      <p>
                        ₹
                        {Number(item.price).toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}

                <hr />

                <div className="order-tracker">
                  <h3>Order Status</h3>

                  {order.status === "Cancelled" ? (
                    <div className="cancelled-order">
                      ❌ Order Cancelled
                    </div>
                  ) : (
                    <div className="timeline">
                      {steps.map((step, index) => (
                        <div className="timeline-item" key={step}>
                          <div className="timeline-left">
                            <div
                              className={`circle ${
                                index < currentIndex
                                  ? "completed"
                                  : index === currentIndex
                                  ? "current"
                                  : "pending"
                              }`}
                            >
                              {index <= currentIndex ? "✓" : ""}
                            </div>

                            {index !== steps.length - 1 && (
                              <div
                                className={`line ${
                                  index < currentIndex
                                    ? "completed-line"
                                    : ""
                                }`}
                              ></div>
                            )}
                          </div>

                          <div
                            className={`step-text ${
                              index === currentIndex
                                ? "current-step"
                                : ""
                            }`}
                          >
                            {step}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {order.status === "Booked" && (
                  <button
                    className="cancel-btn"
                    onClick={() => cancelOrder(order.id)}
                  >
                    Cancel Order
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>
    </>
  );
}