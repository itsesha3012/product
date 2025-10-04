import mongoose from "mongoose";
 import Counter from "./Counter.js"; // adjust path

const productSchema = new mongoose.Schema({
   serialNo: { type: Number, unique: true },
  name: { type: String, required: true },
   category: { type: mongoose.Schema.Types.ObjectId, ref: "Category" },
  // subcategory: { type: mongoose.Schema.Types.ObjectId, ref: "Subcategory" },
  subcategory: { type: mongoose.Schema.Types.ObjectId, ref: "SubCategory" },
  

  price: { type: Number, required: true },
  description: String,
  images: [String], // store file paths

});
// productSchema.pre("save", async function (next) {
//   if (this.isNew) {
//     const counter = await Counter.findOneAndUpdate(
//       { id: "product_serial" },       // counter ID
//       { $inc: { seq: 1 } },           // increase seq by 1
//       { new: true, upsert: true }     // create if not exists
//     );
//     this.serialNo = counter.seq;       // assign auto number
//   }
//   next();
// });

productSchema.pre("save", async function (next) {
  if (this.isNew) {
    const counter = await Counter.findOneAndUpdate(
      { id: "product_serial" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    console.log("Counter:", counter);
    this.serialNo = counter.seq;
  }
  next();
});

const Product = mongoose.model("Product", productSchema);
export default Product;
