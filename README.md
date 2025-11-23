
# **PantryPilot — Mini Project 1**

PantryPilot is a multi-page recipe explorer that lets users browse meals, filter by category, search by name, and generate fully random recipes. It combines semantic HTML, clean CSS, dynamic JavaScript, and a custom Express backend that serves meal data as JSON.

This project was built to consolidate everything learned across  **Modules 1–4** :

**HTML • CSS • JavaScript • DOM manipulation • Fetch • APIs • Routing • Version Control**

---

## **📌 Features**

### **🏠 Home Page**

* Hero search bar
* Category grid
* Featured random meal
* Popular recipes section
* Navigation links to other pages

### **🔎 Browse Page**

* Live search
* Category filtering
* Sorting options
* Dynamic grid of meal cards
* Empty state handling
* Sticky filter bar

### **🎲 Random Recipe Page**

* “Surprise Me” button
* Random meal fetched from backend
* Tags, category, and area
* Short description preview
* External recipe link or YouTube link
* Template-based rendering

### **🗄️ Backend (Node + Express)**

* `/api/meals` → load all meals
* `/api/meals/random` → return a random meal
* `/api/meals/:id` → lookup specific meal
* Data returned as JSON for frontend fetch calls

### **🎨 Frontend Styling**

* Fully custom CSS (no Bootstrap)
* Modern layout using Flexbox + CSS Grid
* Reusable card components
* Semantic + accessible structure
* Consistent design system (colors, spacing, shadows, radii)

---

## **📁 Project Structure**

<pre class="overflow-visible!" data-start="1818" data-end="2230"><div class="contain-inline-size rounded-2xl relative bg-token-sidebar-surface-primary"><div class="sticky top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>PantryPilot/
│
├── backend/
│   ├── </span><span>server</span><span>.js
│   ├── routes/
│   │   └── meals.js
│   ├── data/
│   │   └── meals.json   (</span><span>or</span><span></span><span>external</span><span> API source)
│   └── package.json
│
├── frontend/
│   ├── </span><span>index</span><span>.html
│   ├── browse.html
│   ├── random.html
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── home.js
│   │   ├── browse.js
│   │   ├── random.js
│   │   └── utils.js
│   └── img/
│
└── README.md
</span></span></code></div></div></pre>

---

## **🚀 How to Run the Project**

### **1. Start the backend**

<pre class="overflow-visible!" data-start="2300" data-end="2346"><div class="contain-inline-size rounded-2xl relative bg-token-sidebar-surface-primary"><div class="sticky top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre! language-bash"><span><span>cd</span><span> backend
npm install
npm run dev
</span></span></code></div></div></pre>

Server runs on:

<pre class="overflow-visible!" data-start="2363" data-end="2392"><div class="contain-inline-size rounded-2xl relative bg-token-sidebar-surface-primary"><div class="sticky top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>http:</span><span>//localhost:3000</span><span>
</span></span></code></div></div></pre>

### **2. Open the frontend**

Since it’s a static site, you can open the HTML files directly or serve them with a simple local server.

Example (VS Code Live Server):

* Right-click `index.html` → “Open with Live Server”

Or use a basic Node server / Python `http.server` if you prefer.

---

## **🧠 JavaScript Techniques Used**

* Fetching JSON data from backend APIs
* Debounced search input
* DOM manipulation
* Template cloning
* Dynamic rendering of grid items
* URLSearchParams for query-based loading
* Conditional UI states (loading, empty, results)

---

## **⚙️ Tools & Libraries**

* **Node.js + Express** (backend API)
* **JavaScript Fetch API**
* **Custom CSS only** (no Bootstrap)
* **JSON-based data flow**

---

## **🧭 Navigation & Pages**

* `index.html` → Home
* `browse.html` → Browse Recipes (search/filter)
* `random.html` → Random Recipe generator

---

## **📊 Data Flow Overview**

1. Frontend requests meal data from backend:
   <pre class="overflow-visible!" data-start="3377" data-end="3452"><div class="contain-inline-size rounded-2xl relative bg-token-sidebar-surface-primary"><div class="sticky top-9"><div class="absolute end-0 bottom-0 flex h-9 items-center pe-2"><div class="bg-token-bg-elevated-secondary text-token-text-secondary flex items-center gap-4 rounded-sm px-2 font-sans text-xs"></div></div></div><div class="overflow-y-auto p-4" dir="ltr"><code class="whitespace-pre!"><span><span>GET /api/meals
   GET /api/meals/random
   GET /api/meals/:</span><span>id</span><span>
   </span></span></code></div></div></pre>
2. Backend returns JSON (either from local data or external API).
3. Frontend parses and injects results into the DOM:
   * Templates for cards
   * Grid rendering
   * Featured section
   * Random recipe card
4. User interacts via:
   * Search bar
   * Filters
   * Random button
   * Category click

---

## **🔧 Version Control**

* Multiple branches created (feature-home, feature-browse, feature-random, etc.)
* Pull requests merged into `main`
* Frequent meaningful commits
* Proper Git workflow demonstrated

---

## **📈 Presentation Outline (5–10 min)**

1. **What is PantryPilot and why did you build it?**
2. **Walkthrough of each page and feature**
3. **Data flow: backend → JSON → frontend rendering**
4. **JavaScript techniques used**
5. **CSS structure + design choices**
6. **Challenges + solutions**
7. **Possible future improvements**

---

## **✨ Future Improvements**

* Full recipe detail page
* Add favorites or saved meals
* Add nutrition facts
* Dark mode
* Real external API swapping
* Category landing pages

---

## **📜 License**

This project was built for educational purposes as part of the VCU Institute of Data Bootcamp — Module 4 Mini Project.
