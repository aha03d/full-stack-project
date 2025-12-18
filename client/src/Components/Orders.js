import React from "react";
import { useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import boxImage from "../Images/box3.png";

const Orders = () => {
  const isLogin = useSelector((state) => state.user.isLogin);
  const location = useLocation();
  const navigate = useNavigate();
  const [order, setOrder] = React.useState(location.state?.order);

  if (!isLogin) {
    return <h3 style={{ textAlign: "center" }}>Please login first</h3>;
  }

  if (!order) {
    return <h3 style={{ textAlign: "center" }}>No order found</h3>;
  }

  const cancelOrder = async () => {
    const ok = window.confirm("Are you sure you want to cancel this order?");
    if (!ok) return;

    const res = await axios.put(
      `${process.env.REACT_APP_SERVER_URL}/orders/cancel/${order._id}`
    );

    setOrder(res.data);
  };


  const statusColor =
    order.status === "Cancelled"
      ? "#d9534f"
      : order.status === "Processing"
      ? "#2e8b57"
      : "#555";

  return (
    <div style={{ padding: "40px" }}>
      {/* Box message */}
      <div
        style={{
          background: "#eefbea",
          padding: "20px",
          borderRadius: "12px",
          textAlign: "center",
        }}
      >
        <h3>We are working on your order to ship it 🚚</h3>
        <img src={boxImage} alt="box" width="120" />
      </div>

      {/* Order details */}
      <div
        style={{
          marginTop: "20px",
          background: "#dff5e1",
          padding: "20px",
          borderRadius: "12px",
        }}
      >
        <h4>Order Details</h4>

        <p>
          <strong>Order Date:</strong>{" "}
          {new Date(order.createdAt).toLocaleDateString()}
        </p>

        <p style={{ fontWeight: "bold" }}>
          Total: {order.total.toFixed(2)} OMR
        </p>

        {order.items.map((item, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginTop: "10px",
              background: "#ffffff",
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "50px",
                height: "50px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />

            <div>
              <p style={{ margin: 0, fontWeight: "bold" }}>{item.name}</p>
              <p style={{ margin: 0 }}>
                {item.quantity} × {item.price} OMR
              </p>
            </div>
          </div>
        ))}

        {/* Status */}
        <p
          style={{
            marginTop: "15px",
            fontWeight: "bold",
            color: statusColor,
          }}
        >
          Status: {order.status}
        </p>

        {/* Buttons */}
        <div
          style={{
            marginTop: "20px",
            display: "flex",
            gap: "15px",
            justifyContent: "center",
          }}
        >
          {/* Cancel Order */}
          {order.status === "Processing" && (
            <button
              onClick={cancelOrder}
              style={{
                background: "#d9534f",
                color: "white",
                border: "none",
                borderRadius: "8px",
                padding: "10px 20px",
                cursor: "pointer",
                fontSize: "15px",
              }}
            >
              Cancel Order
            </button>
          )}

          {/* Continue shopping */}
          <button
            onClick={() => navigate("/list-plants")}
            style={{
              background: "#59a279",
              color: "white",
              border: "none",
              borderRadius: "8px",
              padding: "10px 20px",
              cursor: "pointer",
              fontSize: "15px",
            }}
          >
            Continue Shopping 🌱
          </button>
        </div>
      </div>
    </div>
  );
};

export default Orders;
