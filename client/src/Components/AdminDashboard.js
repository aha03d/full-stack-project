import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [plants, setPlants] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchPlants();
  }, []);

  const fetchPlants = async () => {
    try {
      const res = await axios.get(`${process.env.REACT_APP_SERVER_URL}/plants`);
      setPlants(res.data);
    } catch (err) {
      console.error("Failed to fetch plants:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this plant?")) return;

    try {
      await axios.delete(`${process.env.REACT_APP_SERVER_URL}/plants/${id}`);
      setPlants(plants.filter((p) => p._id !== id));
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      {/* TOP BAR */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2 style={{ color: "#2d6a4f" }}>Admin Dashboard</h2>

        {/* ORDERS BUTTON */}
        <button
          onClick={() => navigate("/admin/orders")}
          title="View Orders"
          style={{
            backgroundColor: "#2d6a4f",
            color: "white",
            border: "none",
            borderRadius: "50%",
            width: "45px",
            height: "45px",
            fontSize: "20px",
            cursor: "pointer",
          }}
        >
          📦
        </button>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
        }}
      >
        <thead style={{ backgroundColor: "#59a279ff", color: "white" }}>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Type</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {plants.map((plant) => (
            <tr
              key={plant._id}
              style={{ backgroundColor: "#dff5e3", textAlign: "center" }}
            >
              <td>
                <img
                  src={plant.imageUrl}
                  alt={plant.name}
                  style={{
                    width: 70,
                    height: 70,
                    objectFit: "cover",
                    borderRadius: 8,
                  }}
                />
              </td>
              <td>{plant.name}</td>
              <td>{plant.type || "-"}</td>
              <td>{plant.price}</td>
              <td>{plant.inStock ? "Yes" : "No"}</td>
              <td>
                <button
                  onClick={() => navigate(`/update-product/${plant._id}`)}
                  style={{
                    backgroundColor: "#2d6a4f",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    padding: "5px 10px",
                    marginRight: "5px",
                    cursor: "pointer",
                  }}
                >
                  ✏️
                </button>

                <button
                  onClick={() => handleDelete(plant._id)}
                  style={{
                    backgroundColor: "#e63946",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    padding: "5px 10px",
                    cursor: "pointer",
                  }}
                >
                  🗑️
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ textAlign: "right", marginTop: 20 }}>
        <button
          onClick={() => navigate("/AddPlant")}
          style={{
            backgroundColor: "#59a279ff",
            color: "white",
            border: "none",
            borderRadius: "10px",
            padding: "10px 20px",
            cursor: "pointer",
          }}
        >
          Add New Plant
        </button>
      </div>
    </div>
  );
};

export default AdminDashboard;
