import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { sequelize } from "./models/index.js";
import authRoutes from "./routes/auth.js";
import userRoutes from "./routes/users.js";
import plantRoutes from "./routes/plants.js";
import obsRoutes from "./routes/observations.js";
import mongoose from "mongoose";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// static uploads
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/plants", plantRoutes);
app.use("/api/observations", obsRoutes);

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await sequelize.authenticate();
    // ensure models/tables exist (don't force here in production)
    await sequelize.sync();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed starting server:", err);
  }
};

start();


mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));