// import express from "express";
// import { Category, SubCategory } from "../models/Category.js";

// const router = express.Router();

// // ----------------- ADD CATEGORY -----------------
// router.post("/", async (req, res) => {
//   try {
//     const { name, slug, description } = req.body;

//     const existing = await Category.findOne({ slug });
//     if (existing) return res.status(400).json({ message: "Category already exists" });

//     const category = new Category({ name, slug, description });
//     await category.save();

//     res.json({ message: "Category added successfully", category });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });


// // ----------------- GET ALL CATEGORIES -----------------
// router.get("/", async (req, res) => {
//   try {
//     const categories = await Category.find().populate("subCategories");
//     res.json(categories);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- GET SINGLE CATEGORY -----------------
// router.get("/:id", async (req, res) => {
//   try {
//     const category = await Category.findById(req.params.id).populate("subCategories");
//     if (!category) return res.status(404).json({ message: "Category not found" });
//     res.json(category);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- UPDATE CATEGORY -----------------
// router.put("/:id", async (req, res) => {
//   try {
//     const { name, slug, description } = req.body;
//     const category = await Category.findById(req.params.id);
//     if (!category) return res.status(404).json({ message: "Category not found" });

//     category.name = name || category.name;
//     category.slug = slug || category.slug;
//     category.description = description || category.description;

//     await category.save();
//     res.json({ message: "Category updated successfully", category });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- DELETE CATEGORY -----------------
// router.delete("/:id", async (req, res) => {
//   try {
//     const category = await Category.findByIdAndDelete(req.params.id);
//     if (!category) return res.status(404).json({ message: "Category not found" });

//     // also delete subcategories linked to this category
//     await SubCategory.deleteMany({ parentCategory: category._id });

//     res.json({ message: "Category deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- ADD SUBCATEGORY -----------------
// router.post("/:id/subcategory", async (req, res) => {
//   try {
//     const { name, slug, description } = req.body;
//     const category = await Category.findById(req.params.id);
//     if (!category) return res.status(404).json({ message: "Category not found" });

//     const existing = await SubCategory.findOne({ slug });
//     if (existing) return res.status(400).json({ message: "Subcategory already exists" });

//     const subCategory = new SubCategory({
//       name,
//       slug,
//       description,
//       parentCategory: category._id,
//     });
//     await subCategory.save();

//     // add reference to category
//     category.subCategories.push(subCategory._id);
//     await category.save();

//     res.json({ message: "Subcategory added successfully", subCategory, category });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- UPDATE SUBCATEGORY -----------------
// router.put("/:id/subcategory/:subId", async (req, res) => {
//   try {
//     const { name, slug, description } = req.body;
//     const { subId } = req.params;

//     const subCategory = await SubCategory.findById(subId);
//     if (!subCategory) return res.status(404).json({ message: "Subcategory not found" });

//     subCategory.name = name || subCategory.name;
//     subCategory.slug = slug || subCategory.slug;
//     subCategory.description = description || subCategory.description;

//     await subCategory.save();
//     res.json({ message: "Subcategory updated successfully", subCategory });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- DELETE SUBCATEGORY -----------------
// router.delete("/:id/subcategory/:subId", async (req, res) => {
//   try {
//     const { id, subId } = req.params;
//     const category = await Category.findById(id);
//     if (!category) return res.status(404).json({ message: "Category not found" });

//     // remove from category.subCategories array
//     category.subCategories = category.subCategories.filter(sub => sub.toString() !== subId);
//     await category.save();

//     // delete the subcategory itself
//     await SubCategory.findByIdAndDelete(subId);

//     res.json({ message: "Subcategory deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;
// import express from "express";
// import { Category, SubCategory } from "../models/Category.js";
// import { upload } from "../middleware/upload.js"; // ✅ using your existing multer config

// const router = express.Router();
// router.get("/", async (req, res) => {
//   try {
//     const categories = await Category.find().populate("subCategories");
//     res.json(categories);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// router.get("/:id", async (req, res) => {
//   try {
//     const category = await Category.findById(req.params.id).populate("subCategories");
//     if (!category) return res.status(404).json({ message: "Category not found" });
//     res.json(category);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- ADD CATEGORY (with optional image) -----------------
// router.post("/", upload.single("image"), async (req, res) => {
//   try {
//     const { name, slug, description } = req.body;

//     const existing = await Category.findOne({ slug });
//     if (existing) return res.status(400).json({ message: "Category already exists" });

//     const category = new Category({
//       name,
//       slug,
//       description,
//       image: req.file ? `/uploads/${req.file.filename}` : null,
//     });

//     await category.save();
//     res.json({ message: "Category added successfully", category });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- GET ALL CATEGORIES -----------------

// // ----------------- GET SINGLE CATEGORY -----------------

// // ----------------- UPDATE CATEGORY (with image) -----------------
// router.put("/:id", upload.single("image"), async (req, res) => {
//   try {
//     const { name, slug, description } = req.body;
//     const category = await Category.findById(req.params.id);
//     if (!category) return res.status(404).json({ message: "Category not found" });

//     category.name = name || category.name;
//     category.slug = slug || category.slug;
//     category.description = description || category.description;
//     if (req.file) category.image = `/uploads/${req.file.filename}`;

//     await category.save();
//     res.json({ message: "Category updated successfully", category });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- DELETE CATEGORY -----------------
// router.delete("/:id", async (req, res) => {
//   try {
//     const category = await Category.findByIdAndDelete(req.params.id);
//     if (!category) return res.status(404).json({ message: "Category not found" });

//     await SubCategory.deleteMany({ parentCategory: category._id });
//     res.json({ message: "Category deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- ADD SUBCATEGORY (with optional image) -----------------
// router.post("/:id/subcategory", upload.single("image"), async (req, res) => {
//   try {
//     const { name, slug, description } = req.body;
//     const category = await Category.findById(req.params.id);
//     if (!category) return res.status(404).json({ message: "Category not found" });

//     const existing = await SubCategory.findOne({ slug });
//     if (existing) return res.status(400).json({ message: "Subcategory already exists" });

//     const subCategory = new SubCategory({
//       name,
//       slug,
//       description,
//       parentCategory: category._id,
//       image: req.file ? `/uploads/${req.file.filename}` : null,
//     });

//     await subCategory.save();

//     category.subCategories.push(subCategory._id);
//     await category.save();

//     res.json({ message: "Subcategory added successfully", subCategory, category });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- UPDATE SUBCATEGORY (with image) -----------------
// router.put("/:id/subcategory/:subId", upload.single("image"), async (req, res) => {
//   try {
//     const { name, slug, description } = req.body;
//     const { subId } = req.params;

//     const subCategory = await SubCategory.findById(subId);
//     if (!subCategory) return res.status(404).json({ message: "Subcategory not found" });

//     subCategory.name = name || subCategory.name;
//     subCategory.slug = slug || subCategory.slug;
//     subCategory.description = description || subCategory.description;
//     if (req.file) subCategory.image = `/uploads/${req.file.filename}`;

//     await subCategory.save();
//     res.json({ message: "Subcategory updated successfully", subCategory });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // ----------------- DELETE SUBCATEGORY -----------------
// router.delete("/:id/subcategory/:subId", async (req, res) => {
//   try {
//     const { id, subId } = req.params;
//     const category = await Category.findById(id);
//     if (!category) return res.status(404).json({ message: "Category not found" });

//     category.subCategories = category.subCategories.filter(sub => sub.toString() !== subId);
//     await category.save();

//     await SubCategory.findByIdAndDelete(subId);

//     res.json({ message: "Subcategory deleted successfully" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });
import express from "express";
import { Category, SubCategory } from "../models/Category.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// ----------------- GET ALL CATEGORIES -----------------
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find().populate("subCategories");
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ----------------- GET SINGLE CATEGORY -----------------
router.get("/:id", async (req, res) => {
  try {
    const category = await Category.findById(req.params.id).populate("subCategories");
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ----------------- ADD CATEGORY -----------------
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, slug, description } = req.body;

    const existing = await Category.findOne({ slug });
    if (existing) return res.status(400).json({ message: "Category already exists" });

    const category = new Category({
      name,
      slug,
      description,
      image: req.file ? `/uploads/${req.file.filename}` : null,
    });

    await category.save();
    res.json({ message: "Category added successfully", category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ----------------- UPDATE CATEGORY -----------------
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, slug, description } = req.body;
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });

    category.name = name || category.name;
    category.slug = slug || category.slug;
    category.description = description || category.description;
    if (req.file) category.image = `/uploads/${req.file.filename}`;

    await category.save();
    res.json({ message: "Category updated successfully", category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ----------------- DELETE CATEGORY -----------------
router.delete("/:id", async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });

    await SubCategory.deleteMany({ parentCategory: category._id });
    res.json({ message: "Category deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ----------------- ADD SUBCATEGORY -----------------
router.post("/:id/subcategory", upload.single("image"), async (req, res) => {
  try {
    const { name, slug, description } = req.body;
    const category = await Category.findById(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });

    const existing = await SubCategory.findOne({ slug });
    if (existing) return res.status(400).json({ message: "Subcategory already exists" });

    const subCategory = new SubCategory({
      name,
      slug,
      description,
      parentCategory: category._id,
      image: req.file ? `/uploads/${req.file.filename}` : null,
    });

    await subCategory.save();
    category.subCategories.push(subCategory._id);
    await category.save();

    res.json({ message: "Subcategory added successfully", subCategory, category });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ----------------- UPDATE SUBCATEGORY -----------------
router.put("/:id/subcategory/:subId", upload.single("image"), async (req, res) => {
  try {
    const { name, slug, description } = req.body;
    const { subId } = req.params;

    const subCategory = await SubCategory.findById(subId);
    if (!subCategory) return res.status(404).json({ message: "Subcategory not found" });

    subCategory.name = name || subCategory.name;
    subCategory.slug = slug || subCategory.slug;
    subCategory.description = description || subCategory.description;
    if (req.file) subCategory.image = `/uploads/${req.file.filename}`;

    await subCategory.save();
    res.json({ message: "Subcategory updated successfully", subCategory });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ----------------- DELETE SUBCATEGORY -----------------
router.delete("/:id/subcategory/:subId", async (req, res) => {
  try {
    const { id, subId } = req.params;
    const category = await Category.findById(id);
    if (!category) return res.status(404).json({ message: "Category not found" });

    category.subCategories = category.subCategories.filter(sub => sub.toString() !== subId);
    await category.save();

    await SubCategory.findByIdAndDelete(subId);

    res.json({ message: "Subcategory deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;



