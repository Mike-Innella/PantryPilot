// frontend/js/home.js
import { qs, createEl } from "./utils.js";

// DOM Targets
const searchForm = qs("#searchForm");
const searchInput = qs("#searchInput");
const categoriesGrid = qs("#categoriesGrid");
const featuredMeal = qs("#featuredMeal");
const popularGrid = qs("#popularGrid");
const yearSpan = qs("#year");

// Templates
const categoryTemplate = qs("#category-template");
const featuredTemplate = qs("#featured-template");
const popularTemplate = qs("#popular-template");

// Backend base
const API_BASE = "/api/meals";

// Search bar navigation
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = searchInput.value.trim();
  if (!q) return;
  window.location.href = `./browse.html?q=${encodeURIComponent(q)}`;
});

// Fetch helpers
async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.statusText}`);
  return res.json();
}

// Render categories
async function renderCategories() {
  const data = await fetchJSON(`${API_BASE}/categories`);
  const categories = data.categories || [];

  categoriesGrid.innerHTML = "";

  categories.forEach((cat) => {
    const clone = categoryTemplate.content.cloneNode(true);

    const card = clone.querySelector(".categoryCard");
    const img = clone.querySelector(".categoryCard__img");
    const name = clone.querySelector(".categoryCard__name");

    img.src = cat.strCategoryThumb;
    img.alt = cat.strCategory;
    name.textContent = cat.strCategory;

    card.addEventListener("click", () => {
      window.location.href = `./browse.html?c=${encodeURIComponent(
        cat.strCategory
      )}`;
    });

    categoriesGrid.appendChild(clone);
  });
}

// Render featured meal
async function renderFeaturedRandom() {
  const data = await fetchJSON(`${API_BASE}/random`);
  const meal = data.meals ? data.meals[0] : null;

  featuredMeal.innerHTML = "";

  if (!meal) {
    featuredMeal.textContent = "No featured meal available right now.";
    return;
  }

  const clone = featuredTemplate.content.cloneNode(true);

  const img = clone.querySelector(".featuredCard__img");
  const title = clone.querySelector(".featuredCard__title");
  const desc = clone.querySelector(".featuredCard__desc");
  const btn = clone.querySelector(".featuredCard__btn");
  const tagsWrap = clone.querySelector(".featuredCard__tags");

  img.src = meal.strMealThumb;
  img.alt = meal.strMeal;
  title.textContent = meal.strMeal;

  // short description from instructions (fallback if missing)
  const shortText = (meal.strInstructions || "").slice(0, 160);
  desc.textContent = shortText
    ? `${shortText}...`
    : "Click to view full recipe.";

  // tags
  tagsWrap.innerHTML = "";
  const cuisineTag = createEl("span", "tag", meal.strArea);
  const categoryTag = createEl("span", "tag", meal.strCategory);
  tagsWrap.append(cuisineTag, categoryTag);

  btn.addEventListener("click", () => {
    window.location.href = `./random.html?id=${meal.idMeal}`;
  });

  featuredMeal.appendChild(clone);
}

// Render popular meals
async function renderPopular() {
  popularGrid.innerHTML = "Loading popular recipes...";

  // pick a “popular” category you like
  const POPULAR_CATEGORY = "Chicken";

  const data = await fetchJSON(
    `${API_BASE}/by-category?c=${encodeURIComponent(POPULAR_CATEGORY)}`
  );

  const meals = data.meals || [];
  const popularMeals = meals.slice(0, 6);

  popularGrid.innerHTML = "";

  if (!popularMeals.length) {
    popularGrid.textContent = "Popular recipes unavailable right now.";
    return;
  }

  popularMeals.forEach((meal) => {
    const clone = popularTemplate.content.cloneNode(true);

    const card = clone.querySelector(".recipeCard");
    const img = clone.querySelector(".recipeCard__img");
    const title = clone.querySelector(".recipeCard__title");
    const meta = clone.querySelector(".recipeCard__meta");

    img.src = meal.strMealThumb;
    img.alt = meal.strMeal;
    title.textContent = meal.strMeal;
    meta.textContent = POPULAR_CATEGORY;

    card.addEventListener("click", () => {
      window.location.href = `./random.html?id=${meal.idMeal}`;
    });

    popularGrid.appendChild(clone);
  });
}

// Init
function initFooterYear() {
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

async function initHome() {
  initFooterYear();

  try {
    await renderCategories();
    await renderFeaturedRandom();
    await renderPopular();
  } catch (err) {
    console.error(err);
    // soft fail UI
    categoriesGrid.textContent = "Failed to load categories.";
    featuredMeal.textContent = "Failed to load featured meal.";
    popularGrid.textContent = "Failed to load popular recipes.";
  }
}

initHome();
