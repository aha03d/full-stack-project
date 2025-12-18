import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    userEmail: { type: String, required: true }, // ✅ جديد
    items: [
      {
        plantId: String,
        name: String,
        price: Number,
        image: String,
        quantity: Number,
      },
    ],
    total: { type: Number, required: true },
    status: {
      type: String,
      default: "Processing",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", OrderSchema);
