const API_URL =
  "https://countries.dev/countries?fields=name,alpha2Code,capital,population,region,languages,flags";

const countriesGrid = document.getElementById("countriesGrid");
const loadingText = document.getElementById("loadingText");
const errorText = document.getElementById("errorText");
const countryCount = document.getElementById("countryCount");

async function fetchCountries() {
  loadingText.classList.remove("hidden");
  errorText.classList.add("hidden");
  countriesGrid.innerHTML = "";

  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    // Sort alphabetically by country name
    const sortedCountries = data.sort((a, b) =>
      (a.name || "").localeCompare(b.name || ""),
    );

    loadingText.classList.add("hidden");
    countryCount.textContent = `${sortedCountries.length} Countries`;
    renderCountries(sortedCountries);
  } catch (error) {
    loadingText.classList.add("hidden");
    countryCount.textContent = "0 Countries";
    errorText.classList.remove("hidden");
    console.error("Error fetching countries:", error);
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

fetchCountries();
