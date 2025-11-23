// frontend/js/utils.js

/**
 * Query selector shorthand
 * @param {string} selector
 * @param {Element|Document} [scope=document]
 * @returns {Element|null}
 */
export function qs(selector, scope = document) {
  return scope.querySelector(selector);
}

/**
 * Query selector all as array
 * @param {string} selector
 * @param {Element|Document} [scope=document]
 * @returns {Element[]}
 */
export function qsa(selector, scope = document) {
  return [...scope.querySelectorAll(selector)];
}

/**Create element with optional class and text
 * @param {string} tag
 * @param {string} [className]
 * @param {string} [textContent]
 * @returns {Element}
 */
export function createEl(tag, className = null, text = null) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

/**
 * Fetch JSON with optional options (e.g., signal)
 * @param {string} url
 * @param {RequestInit} [options]
 * @returns {Promise<any>}
 */
export async function fetchJSON(url, options = {}) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`Failed to fetch ${url}: ${res.statusText}`);
  return res.json();
}

/** Read a query parameter from URL
 * @param {string} key
 * @returns {string|null}
 */
export function getParam(key) {
  const params = new URLSearchParams(window.location.search);
  const val = params.get(key);
  return val ? decodeURIComponent(val) : null;
}

/**
 * Replace or update query params
 * @param {Object} params
 */
export function updateParams(params = {}) {
  const url = new URL(window.location.href);
  Object.entries(params).forEach(([key, val]) => {
    if (val === null || val === undefined) {
      url.searchParams.delete(key);
    } else {
      url.searchParams.set(key, val);
    }
  });
  window.history.replaceState({}, "", url.toString());
}

/**
 * Basic debounce
 * @param {Function} fn
 * @param {number} delay
 * @returns {Function}
 */
export function debounce(fn, delay = 300) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Capitalize a string
 * @param {string} str
 * @returns {string}
 */
export function cap(str = "") {
  return str.charAt(0).toUpperCase() + str.slice(1);
}
