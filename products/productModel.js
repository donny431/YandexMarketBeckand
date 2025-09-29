import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    fullPrice: { type: Number, required: true },
    sellPrice: { type: Number, required: true },
    pricePerMonth: { type: Number, default: 0 },
    available: { type: Number, required: true },
    images: { type: [String], default: [] },
    commentsCount: { type: Number, default: 0 },
    orders: { type: Number, default: 0 },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category", // ✅ Должно совпадать с моделью
      required: true,
    },
  },
  { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);
export default Product;
