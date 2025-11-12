import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/productModel.js";
import products from "./data/products.js";

dotenv.config();

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();               // clear old
    await Product.insertMany(products);       // insert new
    console.log("✅ Data Imported!");
    process.exit();
  } catch (error) {
    console.error("❌ Error importing data:", error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    console.log("🗑️  Data Destroyed!");
    process.exit();
  } catch (error) {
    console.error("❌ Error destroying data:", error);
    process.exit(1);
  }
};

// Command-line switch: node seeder.js -d  → deletes
if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
