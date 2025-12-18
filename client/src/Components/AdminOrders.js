import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_SERVER_URL}/admin/orders`);
      setOrders(res.data);
    } catch (err) {
      console.error("Failed to fetch orders", err);
    }
  };

  const getCardStyle = (status) => {
    if (status === "Cancelled") {
      return "#f8d7da"; 
    }
    if (status === "Processing") {
      return "#dff5e3"; 
    }
    return "#dff5e3";
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h2 style={{ color: "#2d6a4f", textAlign: "center" }}>
        All Orders (Admin)
      </h2>

      {orders.length === 0 && (
        <p style={{ textAlign: "center" }}>No orders found</p>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        {orders.map((order) => (
          <div
            key={order._id}
            style={{
              background: getCardStyle(order.status),
              borderRadius: "15px",
              padding: "20px",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            {/* Order Info */}
            <div style={{ marginBottom: "15px" }}>
              <p>
                <strong>Email:</strong> {order.userEmail}
              </p>
              <p>
                <strong>Status:</strong> {order.status}
              </p>
              <p>
                <strong>Total:</strong> {order.total} OMR
              </p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>

            {/* Items Table */}
            <table
              width="100%"
              cellPadding="10"
              style={{
                borderCollapse: "collapse",
                background: "white",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <thead style={{ backgroundColor: "#59a279ff", color: "white" }}>
                <tr>
                  <th align="left">Plant Name</th>
                  <th align="center">Quantity</th>
                  <th align="center">Price</th>
                </tr>
              </thead>

              <tbody>
                {order.items.map((item, index) => (
                  <tr key={index} style={{ textAlign: "center" }}>
                    <td align="left">{item.name}</td>
                    <td>{item.quantity}</td>
                    <td>{item.price} OMR</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminOrders;
