import mongoose from "mongoose";

/* ---------- MongoDB connection ---------- */
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI;
    await mongoose.connect(mongoURI);
    console.log("MongoDB Connected: goCodeShop");
  } catch (err) {
    console.error("MongoDB Connection Error:", err.message);
    process.exit(1);
  }
};
export { connectDB };