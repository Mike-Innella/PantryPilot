// routes/meals.js
import express from "express";
const router = express.Router();

// BASE_URL
const BASE_URL = "https://www.themealdb.com/api/json/v1/1/";

// async fetch helper function
async function proxyFetch(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch from ${BASE_URL}${endpoint}`);
  }
  return response.json();
}

// router categories endpoint
router.get("/categories", async (req, res) => {
  try {
    const data = await proxyFetch("categories.php"); // removed leading slash
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// router random meal endpoint
router.get("/random", async (req, res) => {
  try {
    const data = await proxyFetch("random.php"); // removed leading slash
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// router by search endpoint
router.get("/search", async (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res.status(400).json({ error: "Query parameter 'q' is required" });
  }
  try {
    const data = await proxyFetch(`search.php?s=${encodeURIComponent(q)}`); // removed leading slash
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// router by-category endpoint
router.get("/by-category", async (req, res) => {
  const { c } = req.query;
  if (!c) {
    return res.status(400).json({ error: "Query parameter 'c' is required" });
  }

  try {
    const data = await proxyFetch(`filter.php?c=${encodeURIComponent(c)}`); // ✔ correct
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// default browse list (all meals)
router.get("/", async (req, res) => {
  try {
    const data = await proxyFetch("search.php?s=");
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// router by ID endpoint
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const data = await proxyFetch(`lookup.php?i=${encodeURIComponent(id)}`); // removed leading slash
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
