// frontend/js/random.js
import { qs, createEl } from "./utils.js";

// DOM Targets
const randomBtn = qs("#randomBtn");
const randomMeal = qs("#randomMeal");
const randomEmpty = qs("#randomEmpty");
const yearSpan = qs("#year");

// Template
const randomTemplate = qs("#random-template");

// Backend base
const API_BASE = "/api/meals";

// Simple fetch helper
async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.statusText}`);
  return res.json();
}

// Set footer year
function setYear() {
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();
}

// Render a meal into the random card
function renderMeal(meal) {
  if (!meal) {
    randomMeal.style.display = "none";
    randomEmpty.style.display = "block";
    randomEmpty.textContent = "No meal found. Try again!";
    return;
  }

  const clone = randomTemplate.content.cloneNode(true);

  const img = clone.querySelector(".randomCard__img");
  const title = clone.querySelector(".randomCard__title");
  const meta = clone.querySelector(".randomCard__meta");
  const desc = clone.querySelector(".randomCard__desc");
  const tagsWrap = clone.querySelector(".randomCard__tags");
  const link = clone.querySelector(".randomCard__link");

  img.src = meal.strMealThumb;
  img.alt = meal.strMeal;

  title.textContent = meal.strMeal;
  meta.textContent = `${meal.strCategory || "Unknown"} • ${
    meal.strArea || "Unknown"
  }`;

  const shortText = (meal.strInstructions || "").slice(0, 220);
  desc.textContent = shortText
    ? `${shortText}...`
    : "Click below to view full recipe.";

  tagsWrap.innerHTML = "";
  if (meal.strArea) tagsWrap.appendChild(createEl("span", "tag", meal.strArea));
  if (meal.strCategory)
    tagsWrap.appendChild(createEl("span", "tag", meal.strCategory));

  if (meal.strSource) {
    link.href = meal.strSource;
    link.style.display = "inline-block";
  } else if (meal.strYoutube) {
    link.href = meal.strYoutube;
    link.textContent = "Watch on YouTube →";
    link.style.display = "inline-block";
  } else {
    link.href = "#";
    link.style.display = "none";
  }

  randomMeal.innerHTML = "";
  randomMeal.appendChild(clone);

  randomEmpty.style.display = "none";
  randomMeal.style.display = "block";
}

// Get a random meal from the API
async function getRandomMeal() {
  randomBtn.disabled = true;
  const prevText = randomBtn.textContent;
  randomBtn.textContent = "Loading...";

  try {
    const data = await fetchJSON(`${API_BASE}/random`);
    const meal = data.meals ? data.meals[0] : null;
    renderMeal(meal);
  } catch (err) {
    console.error(err);
    renderMeal(null);
  } finally {
    randomBtn.disabled = false;
    randomBtn.textContent = prevText;
  }
}

// If URL has ?id=123, load that meal immediately (from Featured button)
async function maybeLoadMealFromId() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  if (!id) return;

  try {
    const data = await fetchJSON(`${API_BASE}/${encodeURIComponent(id)}`);
    const meal = data.meals ? data.meals[0] : null;
    renderMeal(meal);
  } catch (err) {
    console.error(err);
    renderMeal(null);
  }
}

// Init
setYear();
maybeLoadMealFromId();

// Events
randomBtn.addEventListener("click", getRandomMeal);
