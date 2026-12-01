import mongoose from "mongoose";

const connectDB = (mongoUri) => {
  if (!mongoUri) {
    console.warn("Warning: MONGO_URI is not set. Using in-memory store.");
    return;
  }
  mongoose
    .connect(mongoUri, { serverSelectionTimeoutMS: 3000 })
    .then(() => {
      console.log("Connected to MongoDB");
    })
    .catch((err) => {
      console.warn("MongoDB unreachable, using in-memory store:", err.message);
    });
};

export default connectDB;
