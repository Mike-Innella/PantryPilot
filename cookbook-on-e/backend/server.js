// server.js
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import mealsRouter from "./routes/meals.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API router
app.use("/api/meals", mealsRouter);

// Static frontend hosting
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendPath = path.join(__dirname, "../frontend");

// Serve frontend files
app.use(express.static(frontendPath));

// HTML fallback (Express 5 wildcard-safe)
app.get(/^(?!\/api).*/, (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
