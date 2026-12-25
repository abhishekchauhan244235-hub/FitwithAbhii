import mongoose from "mongoose";

export const productVariantSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, trim: true },
    flavor: { type: String, required: true, trim: true },
    size: { type: String, required: true, trim: true },
    mrpPrice: { type: Number, required: true, min: 0 },
    salePrice: { type: Number, required: true, min: 0 },
    stockCount: { type: Number, required: true, min: 0, default: 0 },
  },
  { timestamps: false }
);

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    brand: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["CREATINE", "WHEY_PROTEIN", "PLANT_PROTEIN", "PRE_WORKOUT", "ACCESSORIES"],
      required: true,
    },
    description: { type: String, required: true },
    benefits: { type: [String], default: [] },
    nutritionFacts: { type: mongoose.Schema.Types.Mixed, default: {} },
    rating: { type: Number, min: 0, max: 5, default: 0 },
    reviewCount: { type: Number, min: 0, default: 0 },
    isBogo: { type: Boolean, default: false },
    saleTag: { type: String, default: "" },
    imageUrl: { type: String, default: "" },
    variants: { type: [productVariantSchema], validate: [(v) => v.length > 0, "Add at least one product variant"] },
  },
  { timestamps: true }
);

productSchema.index({ category: 1, rating: -1 });
productSchema.index({ name: "text", brand: "text", description: "text" });

const Product = mongoose.model("Product", productSchema);
export default Product;
