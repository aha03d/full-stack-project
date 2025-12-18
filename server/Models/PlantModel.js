import mongoose from "mongoose";

const plantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String },
  price: { type: Number, required: true },
  inStock: { type: Boolean, default: true },
  imageUrl: { type: String }, 
});

const Plant = mongoose.model("Plant", plantSchema);
export default Plant;
