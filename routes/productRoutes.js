// import express from "express";
// import Product from "../models/Product.js";
// import { upload } from "../middleware/upload.js";

// const router = express.Router();

// // Add product
// router.post("/", upload.array("images", 5), async (req, res) => {
//   try {
//     const { name, price, description } = req.body;
//     const images = req.files.map(file => `/uploads/${file.filename}`);

//     const product = new Product({ name, price, description, images });
//     await product.save();

//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get single product
// router.get("/:id", async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     res.json(product);
//   } catch (err) {
//     res.status(404).json({ message: "Product not found" });
//   }
// });

// // Update product
// router.put("/:id",  upload.array("images", 5), async (req, res) => {
//   try {
//     const { name, price, description } = req.body;
//     const product = await Product.findById(req.params.id);

//     if (!product) return res.status(404).json({ message: "Product not found" });

//     product.name = name || product.name;
//     product.price = price || product.price;
//     product.description = description || product.description;

//     if (req.files && req.files.length > 0) {
//       product.images = req.files.map(file => `/uploads/${file.filename}`);
//     }

//     await product.save();
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get all products
// router.get("/", async (req, res) => {
//   const products = await Product.find();
//   res.json(products);
// });

// export default router;
import express from "express";
import Product from "../models/Product.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// Add product
router.post("/", upload.array("images", 5), async (req, res) => {
  try {
    const { name, price, description } = req.body;
    const images = req.files.map(file => `/uploads/${file.filename}`);

    const product = new Product({ name, price, description, images });
    await product.save();

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get single product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Replace an image at a specific index
router.put("/:id/images/:index", upload.single("image"), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const idx = parseInt(req.params.index);
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    // Replace the image
    product.images[idx] = `/uploads/${req.file.filename}`;
    await product.save();

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// Update product
router.put("/:id", upload.array("images", 5), async (req, res) => {
  try {
    const { name, price, description } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) return res.status(404).json({ message: "Product not found" });

    product.name = name || product.name;
    product.price = price || product.price;
    product.description = description || product.description;

    if (req.files && req.files.length > 0) {
      product.images = req.files.map(file => `/uploads/${file.filename}`);
    }

    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

export default router;

