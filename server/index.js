import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcrypt";
import Plant from "./Models/PlantModel.js";
import UserModel from "./Models/UserModel.js";
import Cart from "./Models/CartModel.js";
import Order from "./Models/OrderModel.js";
import dotenv from "dotenv";

dotenv.config();


const app = express();
app.use(cors());
app.use(express.json());
// ================= MongoDB Connect =================
const mongoUri = `mongodb+srv://${process.env.MONGO_USERNAME}:${process.env.MONGO_PASSWORD}@greenspacecluster.mco62tn.mongodb.net/${process.env.MONGO_DATABASE}?retryWrites=true&w=majority`;

mongoose.connect(mongoUri)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("MongoDB connection error:", err));

/* ================= PLANTS ================= */

// Get all plants
app.get("/api/plants", async (req, res) => {
  const plants = await Plant.find();
  res.json(plants);
});

// Add plant
app.post("/api/plants", async (req, res) => {
  const { name, type, price, inStock, imageUrl } = req.body;
  const plant = new Plant({ name, type, price, inStock, imageUrl });
  await plant.save();
  res.json(plant);
});

// Update plant
app.put("/api/plants/:id", async (req, res) => {
  const { id } = req.params;
  const { name, type, price, inStock, imageUrl } = req.body;

  try {
    const plant = await Plant.findById(id);
    if (!plant) return res.status(404).json({ message: "Plant not found" });

    plant.name = name;
    plant.type = type;
    plant.price = price;
    plant.inStock = inStock;
    plant.imageUrl = imageUrl;

    await plant.save();
    res.json({ message: "Plant updated successfully", plant });
  } catch (err) {
    res.status(500).json({ message: "Update failed" });
  }
});

// Delete plant
app.delete("/api/plants/:id", async (req, res) => {
  try {
    await Plant.findByIdAndDelete(req.params.id);
    res.json({ message: "Plant deleted successfully" });
  } catch {
    res.status(500).json({ message: "Delete failed" });
  }
});

/* ================= AUTH ================= */

// Register
app.post("/api/register", async (req, res) => {
  const { name, email, password, profilePic, role } = req.body;

  const exist = await UserModel.findOne({ email });
  if (exist) return res.status(400).json({ message: "Email exists" });

  const hashed = await bcrypt.hash(password, 10);

  const user = new UserModel({
    name,
    email,
    password: hashed,
    profilePic,
    role: role || "user"
  });

  await user.save();
  res.json(user);
});

// Login
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await UserModel.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Invalid" });

  res.json(user);
});

// Logout
app.post("/api/logout", (req, res) => {
  res.json({ message: "User logged out successfully" });
});

/* ================= CART ================= */

app.post("/api/cart/add", async (req, res) => {
  const { userId, plantId } = req.body;

  let cart = await Cart.findOne({ userId });
  if (!cart) cart = new Cart({ userId, items: [] });

  const plant = await Plant.findById(plantId);

  cart.items.push({
    plantId,
    name: plant.name,
    price: plant.price,
    image: plant.imageUrl,
    quantity: 1
  });

  await cart.save();
  res.json(cart);
});

app.get("/api/cart/:userId", async (req, res) => {
  const cart = await Cart.findOne({ userId: req.params.userId });
  res.json(cart || { items: [] });
});

app.delete("/api/cart/remove/:userId/:plantId", async (req, res) => {
  const cart = await Cart.findOne({ userId: req.params.userId });
  cart.items = cart.items.filter(i => i.plantId != req.params.plantId);
  await cart.save();
  res.json(cart);
});

app.delete("/api/cart/clear/:userId", async (req, res) => {
  await Cart.findOneAndDelete({ userId: req.params.userId });
  res.json({ message: "Cart cleared" });
});

/* ================= ORDERS (USER) ================= */

app.post("/api/orders", async (req, res) => {
  const { userId, userEmail, items, total } = req.body;

  try {
    const order = new Order({
      userId,
      userEmail, 
      items,
      total,
    });

    await order.save();
    await Cart.findOneAndDelete({ userId });

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "Order failed" });
  }
});

// Cancel order (NEW)
app.put("/api/orders/cancel/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    if (order.status === "Cancelled") {
      return res.status(400).json({ message: "Order already cancelled" });
    }

    order.status = "Cancelled";
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: "Failed to cancel order" });
  }
});

/* ================= ORDERS (ADMIN) ================= */

//  Get ALL orders for admin
app.get("/api/admin/orders", async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch orders" });
  }
});

app.listen(process.env.PORT, () => console.log("Server running on 5000"));
