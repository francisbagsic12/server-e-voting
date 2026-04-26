/**
 * Express.js Server Configuration
 */

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { testConnection } from "./models/database.js";
import { initializeTables } from "./models/init.js";

dotenv.config();

const app = express();

// Initialize database connection
async function initializeDatabase() {
  try {
    const connected = await testConnection();
    if (connected) {
      console.log("✅ Database connected successfully");
      await initializeTables();
    } else {
      console.error("❌ Failed to connect to database");
      process.exit(1);
    }
  } catch (error) {
    console.error("❌ Database initialization error:", error);
    process.exit(1);
  }
}

// CORS Configuration
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175",
    ],
    credentials: true,
  }),
);

// Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
import adminRoutes from "./routes/adminRoutes.js";
import publicRoutes from "./routes/publicRoutes.js";
import hardwareRoutes from "./routes/hardwareRoutes.js";

app.use("/api/admin", adminRoutes);
app.use("/api/public", publicRoutes);
app.use("/api/hardware", hardwareRoutes);

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await initializeDatabase();
});

export default app;
