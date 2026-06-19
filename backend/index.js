import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import { pool } from "./database/db.js";
import applicationRoutes from "./routes/application.routes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// CORS FIX
app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PATCH", "DELETE"],
  })
);

// DB connection
pool.connect()
  .then(() => console.log("Connected to PostgreSQL database"))
  .catch((err) => console.error("DB connection error:", err));

// Routes
app.use("/applications", applicationRoutes);

// Test route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Job Tracker API is running",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});