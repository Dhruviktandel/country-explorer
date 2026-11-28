const API_URL =
  "https://countries.dev/countries?fields=name,alpha2Code,capital,population,region,languages,flags";

const ITEMS_PER_PAGE = 20;

// For Theme
const themeToggleBtn = document.getElementById("themeToggleBtn");

const countriesGrid = document.getElementById("countriesGrid");
const loadingText = document.getElementById("loadingText");
const errorText = document.getElementById("errorText");
const emptyStateText = document.getElementById("emptyStateText");
const countryCount = document.getElementById("countryCount");
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const regionFilter = document.getElementById("regionFilter");
const loadMoreContainer = document.getElementById("loadMoreContainer");
const paginationInfo = document.getElementById("paginationInfo");
const loadMoreBtn = document.getElementById("loadMoreBtn");

let allCountries = [];
let filteredCountries = [];
let visibleCount = ITEMS_PER_PAGE;

async function fetchCountries() {
  loadingText.classList.remove("hidden");
  errorText.classList.add("hidden");
  emptyStateText.classList.add("hidden");
  loadMoreContainer.classList.add("hidden");
  countriesGrid.innerHTML = "";

  try {
    const response = await axios.get(API_URL);
    const data = response.data;

    // Sort alphabetically by country name
    allCountries = data.sort((a, b) =>
      (a.name || "").localeCompare(b.name || ""),
    );

    loadingText.classList.add("hidden");
    applyFilters();
  } catch (error) {
    loadingText.classList.add("hidden");
    countryCount.textContent = "0 Countries";
    errorText.classList.remove("hidden");
    console.error("Error fetching countries:", error);
  }
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedRegion = regionFilter.value;

  // Show or hide clear button
  clearSearchBtn.classList.toggle("hidden", query.length === 0);

  filteredCountries = allCountries.filter((country) => {
    const name = (country.name || "").toLowerCase();
    const capital = (country.capital || "").toLowerCase();
    const region = country.region || "";

    const matchesSearch = name.includes(query) || capital.includes(query);
    const matchesRegion = selectedRegion === "all" || region === selectedRegion;

    return matchesSearch && matchesRegion;
  });

  // Reset pagination back to first 20 whenever search/filter changes
  visibleCount = ITEMS_PER_PAGE;

  countryCount.textContent = `${filteredCountries.length} ${
    filteredCountries.length === 1 ? "Country" : "Countries"
  }`;

  if (filteredCountries.length === 0 && allCountries.length > 0) {
    emptyStateText.classList.remove("hidden");
    loadMoreContainer.classList.add("hidden");
    countriesGrid.innerHTML = "";
  } else {
    emptyStateText.classList.add("hidden");
    updatePaginatedView();
  }
}

function updatePaginatedView() {
  const countriesToShow = filteredCountries.slice(0, visibleCount);
  renderCountries(countriesToShow);

  const total = filteredCountries.length;
  const shown = countriesToShow.length;

  if (shown < total) {
    loadMoreContainer.classList.remove("hidden");
    paginationInfo.textContent = `Showing ${shown} of ${total} countries`;
  } else {
    loadMoreContainer.classList.add("hidden");
  }
}

function renderCountries(countries) {
  countriesGrid.innerHTML = countries
    .map((country) => {
      const name = country.name || "Unknown";
      const code = country.alpha2Code ? country.alpha2Code.toLowerCase() : "";
      const flag =
        country.flags?.svg ||
        country.flags?.png ||
        (code ? `https://flagcdn.com/${code}.svg` : "");
      const flagAlt = `Flag of ${name}`;
      const capital = country.capital || "N/A";
      const population =
        typeof country.population === "number"
          ? country.population.toLocaleString()
          : "N/A";
      const region = country.region || "N/A";
      const languages =
        Array.isArray(country.languages) && country.languages.length
          ? country.languages.map((lang) => lang.name || lang).join(", ")
          : "N/A";

      return `
        <article class="bg-card-light dark:bg-card-dark border border-border-light dark:border-border-dark rounded-xl overflow-hidden shadow-sm hover:shadow-md hover:border-accent-hover transition-all duration-200 flex flex-col">
          <div class="h-44 w-full overflow-hidden bg-slate-200 dark:bg-slate-800 border-b border-border-light dark:border-border-dark">
            <img
              src="${flag}"
              alt="${flagAlt}"
              loading="lazy"
              class="w-full h-full object-cover"
            />
          </div>

          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <h2 class="text-lg font-extrabold mb-3 text-text-light dark:text-text-dark line-clamp-1" title="${name}">
                ${name}
              </h2>

              <ul class="space-y-1.5 text-sm text-muted-light dark:text-muted-dark">
                <li>
                  <span class="font-bold text-text-light dark:text-text-dark">Capital:</span>
                  ${capital}
                </li>
                <li>
                  <span class="font-bold text-text-light dark:text-text-dark">Population:</span>
                  ${population}
                </li>
                <li>
                  <span class="font-bold text-text-light dark:text-text-dark">Region:</span>
                  ${region}
                </li>
                <li class="line-clamp-2" title="${languages}">
                  <span class="font-bold text-text-light dark:text-text-dark">Languages:</span>
                  ${languages}
                </li>
              </ul>
            </div>

            <div class="mt-4 pt-3 border-t border-border-light dark:border-border-dark flex justify-end">
              <span class="text-xs font-bold px-2.5 py-1 rounded-md bg-accent hover:bg-accent-hover text-slate-900 transition-colors">
                ${region}
              </span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  applyFilters();
});

searchInput.addEventListener("input", () => {
  clearSearchBtn.classList.toggle(
    "hidden",
    searchInput.value.trim().length === 0,
  );
  if (searchInput.value.trim() === "") {
    applyFilters();
  }
});

clearSearchBtn.addEventListener("click", () => {
  searchInput.value = "";
  applyFilters();
  searchInput.focus();
});

regionFilter.addEventListener("change", applyFilters);

loadMoreBtn.addEventListener("click", () => {
  visibleCount += ITEMS_PER_PAGE;
  updatePaginatedView();
});

function updateThemeButtonLabel() {
  const isDark = document.documentElement.classList.contains("dark");
  themeToggleBtn.textContent = isDark ? "Light Mode" : "Dark Mode";
}

themeToggleBtn.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  updateThemeButtonLabel();
});

updateThemeButtonLabel();

fetchCountries();
