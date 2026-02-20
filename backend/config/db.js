import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
  // const connectionString = "mongodb://localhost:27017/";
  const connectionString = process.env.MONGO_URI;
  try {
    await mongoose.connect(connectionString);
    console.log("Database Connected!");
  } catch(error) {
    console.log(error.message);
    process.exit(1);
  }
}

export default connectDB;