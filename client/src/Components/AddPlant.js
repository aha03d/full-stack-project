// src/Components/AddPlant.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const AddPlant = () => {
  const navigate = useNavigate();

  const [plant, setPlant] = useState({
    name: "",
    type: "",
    price: "",
    inStock: true,
    imageUrl: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPlant((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(`${process.env.REACT_APP_SERVER_URL}/plants`, plant);
      alert("Plant added successfully!");
      navigate("/admin"); 
    } catch (err) {
      console.error("Failed to add plant:", err);
      alert("Add failed");
    }
  };

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "600px",
        margin: "0 auto",
        backgroundColor: "#e6f4ea",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          color: "#2d6a4f",
          textAlign: "center",
          marginBottom: "25px",
        }}
      >
        Add New Plant
      </h2>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          backgroundColor: "#f0faf2",
          padding: "20px",
          borderRadius: "12px",
        }}
      >
        <label
          style={{
            display: "flex",
            flexDirection: "column",
            fontWeight: "bold",
            color: "#2d6a4f",
          }}
        >
          Name:
          <input
            type="text"
            name="name"
            value={plant.name}
            onChange={handleChange}
            required
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #2d6a4f",
              marginTop: "5px",
            }}
          />
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            fontWeight: "bold",
            color: "#2d6a4f",
          }}
        >
          Type:
          <input
            type="text"
            name="type"
            value={plant.type}
            onChange={handleChange}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #2d6a4f",
              marginTop: "5px",
            }}
          />
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            fontWeight: "bold",
            color: "#2d6a4f",
          }}
        >
          Price (OMR):
          <input
            type="number"
            name="price"
            value={plant.price}
            onChange={handleChange}
            required
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #2d6a4f",
              marginTop: "5px",
            }}
          />
        </label>

        <label
          style={{
            display: "flex",
            alignItems: "center",
            fontWeight: "bold",
            color: "#2d6a4f",
            gap: "10px",
          }}
        >
          <input
            type="checkbox"
            name="inStock"
            checked={plant.inStock}
            onChange={handleChange}
            style={{ width: "20px", height: "20px" }}
          />
          In Stock
        </label>

        <label
          style={{
            display: "flex",
            flexDirection: "column",
            fontWeight: "bold",
            color: "#2d6a4f",
          }}
        >
          Image URL:
          <input
            type="text"
            name="imageUrl"
            value={plant.imageUrl}
            onChange={handleChange}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #2d6a4f",
              marginTop: "5px",
            }}
          />
        </label>

        <button
          type="submit"
          style={{
            backgroundColor: "#2d6a4f",
            color: "white",
            border: "none",
            borderRadius: "12px",
            padding: "12px",
            cursor: "pointer",
            fontSize: "16px",
            marginTop: "10px",
          }}
        >
          Add Plant
        </button>
      </form>
    </div>
  );
};

export default AddPlant;
