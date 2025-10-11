import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import gameRoutes from "./routes/gameRoutes.js";

dotenv.config();


const app = express();
app.use(express.json());
// Allow only deployed frontend for CORS
app.use(cors({
  origin: "https://mlsc-innovergence-games.netlify.app",
  credentials: true
}));

app.use("/api/auth", authRoutes);
app.use("/api/game", gameRoutes);

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

app.listen(process.env.PORT || 5000, () => console.log("Server running"));
