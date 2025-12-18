import { useSelector, useDispatch } from "react-redux";
import {
  clearCart,
  addToCart,
  decreaseQuantity,
} from "../Features/CartSlice";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isLogin = useSelector((state) => state.user.isLogin);
  const user = useSelector((state) => state.user.user);
  const plants = useSelector((state) => state.cart.plants);

  const total = plants.reduce((sum, p) => sum + p.price * p.quantity, 0);

  if (!isLogin) {
    return <h3 style={{ textAlign: "center" }}>Please login first</h3>;
  }

  const checkout = async () => {
    const ok = window.confirm("Are you sure you want to place the order?");
    if (!ok) return;

    try {
      const response = await axios.post(`${process.env.REACT_APP_SERVER_URL}/orders`, {
        userId: user._id,
        userEmail: user.email,
        items: plants.map((p) => ({
          plantId: p._id,
          name: p.name,
          price: p.price,
          image: p.imageUrl,
          quantity: p.quantity,
        })),
        total,
      });

      dispatch(clearCart());
      navigate("/orders", { state: { order: response.data } });
    } catch (err) {
      alert("Failed to place order");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "1000px", margin: "0 auto" }}>
      <h2 style={{ textAlign: "center", color: "#2d6a4f" }}>Your Cart</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        {plants.map((p) => (
          <div
            key={p._id}
            style={{
              display: "flex",
              alignItems: "center",
              background: "#dff5e3", // light green
              borderRadius: "12px",
              padding: "10px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)", // subtle shadow
            }}
          >
            <img
              src={p.imageUrl}
              alt={p.name}
              style={{
                width: "80px",
                height: "80px",
                objectFit: "cover",
                borderRadius: "8px",
                marginRight: "15px",
              }}
            />

            <div style={{ flex: 1 }}>
              <h3 style={{ margin: "0", color: "#59a279ff" }}>{p.name}</h3>
              <p style={{ margin: "5px 0" }}>{p.price} OMR</p>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <button
                style={{
                  padding: "5px 10px",
                  borderRadius: "5px",
                  border: "1px solid #2d6a4f",
                  backgroundColor: "white",
                  cursor: "pointer",
                }}
                onClick={() => dispatch(decreaseQuantity(p._id))}
              >
                -
              </button>
              <span>{p.quantity}</span>
              <button
                style={{
                  padding: "5px 10px",
                  borderRadius: "5px",
                  border: "1px solid #2d6a4f",
                  backgroundColor: "white",
                  cursor: "pointer",
                }}
                onClick={() => dispatch(addToCart(p))}
              >
                +
              </button>
            </div>

            <div style={{ marginLeft: "20px", fontWeight: "bold" }}>
              {(p.price * p.quantity).toFixed(2)} OMR
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "30px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <button
          style={{
            padding: "10px 20px",
            backgroundColor: "#2d6a4f",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
          onClick={() => navigate("/list-plants")}
        >
          Continue Shopping
        </button>

        <div>
          <h3>Total: {total.toFixed(2)} OMR</h3>
          <button
            style={{
              padding: "10px 20px",
              backgroundColor: "#2d6a4f",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              marginTop: "5px",
            }}
            onClick={checkout}
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
