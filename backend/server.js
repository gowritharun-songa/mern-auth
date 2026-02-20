import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.js";
import router from "./routes/authRoutes.js";
import userRouter from "./routes/userRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;


const allowedOrigins = ['http://localhost:5173', 'http://localhost:3000']
app.use(express.json());
app.use(cors({ origin: allowedOrigins, credentials: true }));
app.use(cookieParser());

// api end points
app.use('/api/auth', router);
app.use('/api/user', userRouter);


connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server running on port " + PORT);
  })
})