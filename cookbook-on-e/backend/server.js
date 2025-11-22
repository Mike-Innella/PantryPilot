// server.js
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import mealsRouter from "./routes/meals.js";

const ap = express();

// Middleware
ap.use(cors());
ap.use(express.json());

// API router
ap.use("/api/meals", mealsRouter);

// Static frontend hosting
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const frontendPath = path.join(__dirname, "..", "frontend");
app.use(express.static(frontendPath));

// HTML fallback
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// Start server
const PORT = process.env.PORT || 3000;
ap.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});