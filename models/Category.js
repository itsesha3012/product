import mongoose from "mongoose";

// ----------------- SubCategory Schema -----------------
const subCategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  image: { type: String }, // ✅ added image (can store URL or file path)
  parentCategory: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
}, { timestamps: true });

// ----------------- Category Schema -----------------
const categorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  image: { type: String }, // ✅ added image (can store URL or file path)
  subCategories: [{ type: mongoose.Schema.Types.ObjectId, ref: "SubCategory" }],
}, { timestamps: true });

// ----------------- Models -----------------
export const Category = mongoose.model("Category", categorySchema);
export const SubCategory = mongoose.model("SubCategory", subCategorySchema);
