// frontend/js/browse.js
import { qs, createEl } from "./utils.js";

// DOM Targets
const filtersForm = qs("#filtersForm");
const searchInput = qs("#searchInput");
const categorySelect = qs("#categorySelect");
const sortSelect = qs("#sortSelect");
const resultsGrid = qs("#resultsGrid");
const resultsCount = qs("#resultsCount");
const emptyState = qs("#emptyState");

// Templates
const browseCardTemplate = qs("#browse-card-template");

// Backend base
const API_BASE = "/api/meals";

// Request cancellation + sequencing
let activeController = null;
let requestSeq = 0;

// Debounce (timer scoped to the debounced function)
function debounce(fn, delay = 300) {
  let timerId = null;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}

// Fetch helpers (supports aborting)
async function fetchJSON(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.statusText}`);
  return res.json();
}

// Read query params from URL (q = search, c = category)
function getBrowseParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    q: (params.get("q") || "").trim(),
    c: (params.get("c") || "All").trim(),
    sort: params.get("sort") || "A-Z",
  };
}

// Populate category dropdown from backend
async function renderCategoryOptions() {
  const data = await fetchJSON(`${API_BASE}/categories`);
  const categories = data.categories || [];

  categorySelect.innerHTML = `<option value="All">All Categories</option>`;

  categories.forEach((cat) => {
    const option = createEl("option", "", cat.strCategory);
    option.value = cat.strCategory;
    categorySelect.appendChild(option);
  });
}

// Decide which backend endpoint to hit based on inputs
function buildEndpoint(query, category) {
  if (query) {
    return `${API_BASE}/search?q=${encodeURIComponent(query)}`;
  }

  if (category && category !== "All") {
    return `${API_BASE}/by-category?c=${encodeURIComponent(category)}`;
  }

  return API_BASE;
}

// Keep URL aligned with current filters
function updateBrowseUrl(query, category, sort) {
  const params = new URLSearchParams();

  if (query) params.set("q", query);
  if (category && category !== "All") params.set("c", category);
  if (sort && sort !== "A-Z") params.set("sort", sort);

  const newUrl = params.toString()
    ? `browse.html?${params.toString()}`
    : "browse.html";

  window.history.replaceState({}, "", newUrl);
}

// Normalize backend meals into consistent shape for rendering
function normalizeMeals(data, selectedCategory) {
  const mealsArray = data?.meals || [];

  return mealsArray.map((meal) => ({
    id: meal.idMeal,
    title: meal.strMeal,
    image: meal.strMealThumb,
    category:
      meal.strCategory || (selectedCategory !== "All" ? selectedCategory : ""),
  }));
}

// Sort meals client-side
function sortMeals(meals, sortValue) {
  const sorted = [...meals];

  switch (sortValue) {
    case "A-Z":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "Z-A":
      sorted.sort((a, b) => b.title.localeCompare(a.title));
      break;
    default:
      break;
  }

  return sorted;
}

// Render meals into results grid
function renderMeals(meals) {
  resultsGrid.innerHTML = "";
  emptyState.hidden = true;

  if (!meals.length) {
    resultsCount.textContent = "0 recipes";
    emptyState.hidden = false;
    return;
  }

  resultsCount.textContent = `${meals.length} recipe${
    meals.length === 1 ? "" : "s"
  }`;

  meals.forEach((meal) => {
    if (browseCardTemplate) {
      const clone = browseCardTemplate.content.cloneNode(true);

      const card = clone.querySelector(".recipeCard");
      const img = clone.querySelector(".recipeCard__img");
      const title = clone.querySelector(".recipeCard__title");
      const meta = clone.querySelector(".recipeCard__meta");

      img.src = meal.image;
      img.alt = meal.title;
      title.textContent = meal.title;
      meta.textContent = meal.category || "Uncategorized";

      card.addEventListener("click", () => {
        window.location.href = `./random.html?id=${meal.id}`;
      });

      resultsGrid.appendChild(clone);
      return;
    }

    // Fallback (shouldn't hit because template exists)
    const fallbackCard = createEl("article", "recipeCard");
    const fallbackImg = createEl("img", "recipeCard__img");
    const fallbackInfo = createEl("div", "recipeCard__info");
    const fallbackTitle = createEl("h3", "recipeCard__title", meal.title);
    const fallbackMeta = createEl(
      "p",
      "recipeCard__meta",
      meal.category || "Uncategorized"
    );

    fallbackImg.src = meal.image;
    fallbackImg.alt = meal.title;

    fallbackInfo.append(fallbackTitle, fallbackMeta);
    fallbackCard.append(fallbackImg, fallbackInfo);

    fallbackCard.addEventListener("click", () => {
      window.location.href = `./random.html?id=${meal.id}`;
    });

    resultsGrid.appendChild(fallbackCard);
  });
}

// Main loader for browse page
async function loadMeals() {
  const query = searchInput.value.trim();
  const category = categorySelect.value;
  const sort = sortSelect.value;

  updateBrowseUrl(query, category, sort);

  const endpoint = buildEndpoint(query, category);
  const seq = ++requestSeq;

  resultsGrid.innerHTML = "Loading recipes...";
  emptyState.hidden = true;

  try {
    if (activeController) activeController.abort();
    activeController = new AbortController();

    const data = await fetchJSON(endpoint, activeController.signal);

    if (seq !== requestSeq) return;

    let meals = normalizeMeals(data, category);

    if (query) {
      const qLower = query.toLowerCase();
      meals = meals.filter((m) => m.title.toLowerCase().includes(qLower));
    }

    if (category && category !== "All") {
      meals = meals.filter((m) => m.category === category);
    }

    const sortedMeals = sortMeals(meals, sort);
    renderMeals(sortedMeals);
  } catch (err) {
    if (err.name === "AbortError") return;
    console.error(err);
    resultsGrid.innerHTML = "";
    resultsCount.textContent = "";
    emptyState.hidden = false;
  }
}

// Wire UI changes to reload meals
let listenersAttached = false;
function attachEventListeners() {
  if (listenersAttached) return;
  listenersAttached = true;

  const debouncedLoadMeals = debounce(loadMeals, 750);

  searchInput.addEventListener("input", debouncedLoadMeals);
  filtersForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    loadMeals();
  });
  categorySelect.addEventListener("change", loadMeals);
  sortSelect.addEventListener("change", loadMeals);
}

// Init browse page
async function initBrowse() {
  const params = getBrowseParams();

  try {
    await renderCategoryOptions();

    if (params.q) searchInput.value = params.q;
    if (params.c) categorySelect.value = params.c;
    if (params.sort) sortSelect.value = params.sort;

    attachEventListeners();
    loadMeals();
  } catch (err) {
    console.error(err);
    resultsGrid.innerHTML = "";
    resultsCount.textContent = "";
    emptyState.hidden = false;
  }
}

initBrowse();
