import { useEffect, useState } from "react";
import SimpleHeader from "../../components/Header/SimpleHeader";
import "./AdminOrders.css";

export default function AdminOrders() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {

      const response = await fetch(
        "http://127.0.0.1:8000/admin/orders"
      );

      const data = await response.json();

      setOrders(data);

    } catch (err) {
      console.log(err);
    }
  };

  const updateStatus = async (id, status) => {

    try {

      await fetch(
        `http://127.0.0.1:8000/admin/orders/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            status,
          }),
        }
      );

      alert("Status Updated");

      loadOrders();

    } catch (err) {

      console.log(err);

    }

  };

  return (
    <>
      <SimpleHeader />

      <div className="admin-orders-container">

        <h1>Admin Order Management</h1>

        {orders.map((order) => (

          <div
            className="admin-order-card"
            key={order.id}
          >

            <div className="admin-order-header">

              <div>

                <h2>
                  Order #{order.id}
                </h2>

                <p>
                  User ID :
                  {" "}
                  {order.user_id}
                </p>

                <p>
                  Payment :
                  {" "}
                  {order.payment_method}
                </p>

                <p>
                  Address :
                  {" "}
                  {order.delivery_address}
                </p>

              </div>

              <div>

                <h2>
                  ₹
                  {Number(order.total_amount).toLocaleString("en-IN")}
                </h2>

              </div>

            </div>

            <hr />

            {order.items.map((item) => (

              <div
                className="admin-product"
                key={item.product_id}
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>

                  <h3>{item.name}</h3>

                  <p>
                    Qty :
                    {" "}
                    {item.quantity}
                  </p>

                  <p>
                    ₹
                    {Number(item.price).toLocaleString("en-IN")}
                  </p>

                </div>

              </div>

            ))}

            <div className="status-section">

              <select
                value={order.status}
                onChange={(e) =>
                  updateStatus(
                    order.id,
                    e.target.value
                  )
                }
              >
                <option>Booked</option>
                <option>Packed</option>
                <option>Dispatched</option>
                <option>Transit</option>
                <option>Out For Delivery</option>
                <option>Delivered</option>
                <option>Cancelled</option>
              </select>

            </div>

          </div>

        ))}

      </div>

    </>
  );

}