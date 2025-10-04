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
// router.post("/:id/add-image", upload.single("images"), async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (!product) return res.status(404).json({ message: "Product not found" });

//     if (!req.file) return res.status(400).json({ message: "No file uploaded" });

//     // Append the new image
//     product.images.push(`/uploads/${req.file.filename}`);
//     await product.save();

//     res.json({ message: "Image added successfully", product });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });
// // Get single product
// router.get("/:id", async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (!product) return res.status(404).json({ message: "Product not found" });
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });
// // Replace an image at a specific index
// router.put("/:id/images/:index", upload.single("image"), async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (!product) return res.status(404).json({ message: "Product not found" });

//     const idx = parseInt(req.params.index);
//     if (!req.file) return res.status(400).json({ message: "No file uploaded" });

//     // Replace the image
//     product.images[idx] = `/uploads/${req.file.filename}`;
//     await product.save();

//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });
// // Delete image at specific index
// // Delete image by URL
// router.delete("/:id/images", async (req, res) => {
//   try {
//     const { imageUrl } = req.body; // send image URL from frontend
//     const product = await Product.findById(req.params.id);
//     if (!product) return res.status(404).json({ message: "Product not found" });

//     // Remove the image
//     const newImages = product.images.filter(img => img !== imageUrl);
//     if (newImages.length === product.images.length) {
//       return res.status(404).json({ message: "Image not found" });
//     }

//     product.images = newImages;
//     await product.save();

//     res.json({ message: "Image deleted successfully", product });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: err.message });
//   }
// });

// // Update product
// router.put("/:id", upload.array("images", 5), async (req, res) => {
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

// // routes/productRoutes.js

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



// ----------------- ADD PRODUCT -----------------
// router.post("/", upload.array("images", 5), async (req, res) => {
//   try {
//     const { name, price, description } = req.body;
//     const images = req.files.map(file => `/uploads/${file.filename}`);

//     const product = new Product({ name, price, description, images });
//     await product.save();

//     res.json({ message: "Product added successfully", product });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });
router.post("/", upload.array("images", 5), async (req, res) => {
  try {
    const product = await Product.create({
      name: req.body.name,
      price: req.body.price,
      description: req.body.description,
      category: req.body.category,
      subcategory: req.body.subcategory,
      images: req.files.map(f => `/uploads/${f.filename}`)
    });
    res.status(201).json(product);
  } catch (err) {
    console.error(err); // <-- log the exact error
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// router.post("/", upload.array("images", 5), async (req, res) => {
//   try {
//     const { name, price, description, category, subcategory } = req.body; // new
//     const images = req.files.map(file => `/uploads/${file.filename}`);

//     const product = new Product({ name, price, description, images, category, subcategory });
//     await product.save();

//     res.json({ message: "Product added successfully", product });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });


// ----------------- GET ALL PRODUCTS -----------------
router.get("/", async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category", "name")      // populate category name
      .populate("subcategory", "name");  // populate subcategory name

    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ----------------- GET SINGLE PRODUCT -----------------
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id", upload.array("images", 5), async (req, res) => {
  try {
    const { name, price, description, category, subcategory } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    product.name = name || product.name;
    product.price = price || product.price;
    product.description = description || product.description;
    product.category = category || product.category;
    product.subcategory = subcategory || product.subcategory;

    if (req.files && req.files.length > 0) {
      product.images = req.files.map(file => `/uploads/${file.filename}`);
    }

    await product.save();
    res.json({ message: "Product updated successfully", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ----------------- UPDATE PRODUCT -----------------
// router.put("/:id", upload.array("images", 5), async (req, res) => {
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
//     res.json({ message: "Product updated successfully", product });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });
// router.put("/:id/images/:index", upload.single("image"), async (req, res) => {
//   const { id, index } = req.params;
//   const product = await Product.findById(id);
//   if (!product) return res.status(404).json({ message: "Product not found" });

//   if (!req.file) return res.status(400).json({ message: "No file uploaded" });
//   const newImagePath = `/uploads/${req.file.filename}`;
//    const idx = parseInt(index);
//   if (!product.images[idx]) return res.status(404).json({ message: "Image index not found" });

//   // if (!product.images[index]) return res.status(404).json({ message: "Image index not found" });
//   // product.images[index] = newImagePath;

//   await product.save();
//   res.json({ message: "Image updated", images: product.images });
// });
router.put("/:id/images/:index", upload.single("image"), async (req, res) => {
  const { id, index } = req.params;
  const product = await Product.findById(id);
  if (!product) return res.status(404).json({ message: "Product not found" });

  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  // <-- Here, convert index to number
  const idx = parseInt(index);
  if (!product.images[idx]) return res.status(404).json({ message: "Image index not found" });

  product.images[idx] = `/uploads/${req.file.filename}`;

  await product.save();
  res.json({ message: "Image updated", images: product.images });
});


// ----------------- ADD IMAGE -----------------
router.post("/:id/add-image", upload.single("images"), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    product.images.push(`/uploads/${req.file.filename}`);
    await product.save();

    res.json({ message: "Image added successfully", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// DELETE product
router.delete("/:id", async (req, res) => {
  console.log("DELETE request hit:", req.params.id);
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ----------------- DELETE IMAGE BY URL -----------------
router.delete("/:id/images", async (req, res) => {
  try {
    const { imageUrl } = req.body; // send image URL from frontend
    if (!imageUrl) return res.status(400).json({ message: "Image URL required" });

    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const index = product.images.indexOf(imageUrl);
    if (index === -1) return res.status(404).json({ message: "Image not found" });

    product.images.splice(index, 1);
    await product.save();

    res.json({ message: "Image deleted successfully", product });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
// Get all products with pagination
// router.get("/", async (req, res) => {
//   try {
//     let { page, limit } = req.query;
//     page = parseInt(page) || 1;       // default to page 1
//     limit = parseInt(limit) || 5;    // default 10 products per page
//     const skip = (page - 1) * limit;

//     const total = await Product.countDocuments();
//     const products = await Product.find().skip(skip).limit(limit);

//     res.json({
//       total,
//       page,
//       totalPages: Math.ceil(total / limit),
//       products
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });



export default router;
