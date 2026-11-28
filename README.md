# Country Explorer

A responsive web application for browsing, searching, and filtering countries worldwide, built with vanilla JavaScript, Tailwind CSS v4, and Axios.

## Features

- **Live Country Data:** Fetches country details (flag, name, capital, population, region, and spoken languages) from the `countries.dev` API and sorts them alphabetically.
- **Search by Name or Capital:** Search form with instant clear (`✕`) button and submit handling to find countries by name or capital city.
- **Region Filter:** Dropdown filter (`Africa`, `Americas`, `Asia`, `Europe`, `Oceania`) that combines with active search queries.
- **Load More Pagination:** Renders the first 20 countries on load and reveals 20 more per click with a live progress counter.
- **Light & Dark Theme Toggle:** Switches between light and dark color schemes with `localStorage` persistence, system theme detection, and an inline `<head>` script to prevent flash of unstyled content.
- **UI States:** Displays dedicated loading, network error, and empty-search states.

## Tech Stack

- **HTML5**
- **Tailwind CSS v4** (`@tailwindcss/cli`)
- **Vanilla JavaScript (ES6+)**
- **Axios** (CDN)
- **REST API:** `https://countries.dev/countries`

## Project Structure

```text
country-explorer/
├── index.html          # Main HTML layout, controls, and anti-flicker theme script
├── app.js              # API fetching, search/region filtering, pagination, and theme logic
├── style.css           # Custom theme color tokens
├── src/
│   ├── input.css       # Tailwind v4 imports and dark mode variant
│   └── output.css      # Compiled Tailwind CSS bundle
├── package.json
└── README.md
```
