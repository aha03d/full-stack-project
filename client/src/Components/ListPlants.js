import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchPlants } from "../Features/plantSlice";
import { addToCart } from "../Features/CartSlice";
import { Link } from "react-router-dom";
import axios from "axios";

const ListPlants = () => {
  const dispatch = useDispatch();

  const { plants, status } = useSelector((state) => state.plants);
  const isLogin = useSelector((state) => state.user.isLogin);
  const user = useSelector((state) => state.user.user);
  const cartPlants = useSelector((state) => state.cart.plants);

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredPlants, setFilteredPlants] = useState([]);

  // Location state
  const [location, setLocation] = useState({ ip: "", country: "", region: "" });

  const getGeoLocation = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_LOCAION_API_KEY}`);
      setLocation({
        ip: response.data.ip,
        country: response.data.location.country,
        region: response.data.location.region,
      });
    } catch (err) {
      console.error("Failed to fetch location");
    }
  };

  useEffect(() => {
    dispatch(fetchPlants());
    if (isLogin) getGeoLocation();
  }, [dispatch, isLogin]);

  useEffect(() => {
    if (plants) {
      setFilteredPlants(
        plants.filter((p) =>
          p.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [searchTerm, plants]);

  const handleAddToCart = (plant) => {
    if (!isLogin) {
      alert("Please login first");
      return;
    }

    dispatch(addToCart(plant));
  };

  if (status === "loading") return <p>Loading plants...</p>;
  if (status === "failed") return <p>Failed to load plants.</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      {/* User welcome & location */}
      {isLogin && user && (
        <div style={{ marginBottom: "15px", textAlign: "left" }}>
          <h3 style={{ color: "#32690bff", margin: "0" }}>
            Welcome, {user.name}!
          </h3>
          <p style={{ color: "#32690bff", margin: "2px 0" }}>
            {location.country}, {location.region} (IP: {location.ip})
          </p>
        </div>
      )}

      {/* Cart icon */}
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: "20px",
        }}
      >
        <Link to="/cart" style={{ position: "relative", fontSize: "24px" }}>
          🛒
          {cartPlants.length > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-8px",
                right: "-10px",
                background: "red",
                color: "white",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: "12px",
              }}
            >
              {cartPlants.reduce((a, p) => a + p.quantity, 0)}
            </span>
          )}
        </Link>
      </div>

      <h2 style={{ textAlign: "center", color: "#2d6a4f" }}>Our Plants</h2>

      {/* Search */}
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <input
          type="text"
          placeholder="Search plants..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: "50%",
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
          }}
        />
      </div>

      {/* Plants */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredPlants.map((plant) => (
          <div
            key={plant._id}
            style={{
              background: "#dff5e3",
              borderRadius: "12px",
              padding: "15px",
              textAlign: "center",
            }}
          >
            <img
              src={plant.imageUrl}
              alt={plant.name}
              style={{
                width: "100%",
                height: "180px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <h3 style={{ color: "#59a279ff" }}>{plant.name}</h3>
            <p>{plant.price} OMR</p>

            <button
              onClick={() => handleAddToCart(plant)}
              style={{
                width: "100%",
                background: "#59a279ff",
                color: "white",
                padding: "8px",
                borderRadius: "10px",
                border: "none",
                cursor: "pointer",
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListPlants;
