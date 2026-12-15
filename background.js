/**
 * Builds the URL for the Aladhan API request to fetch prayer timings.
 * 
 * @param {Object} settings - The user settings containing country, city, method, and optional latitude/longitude.
 * @param {string} date - The date in format "dd-mm-yyyy" for which to fetch timings.
 * @returns {string} The complete API URL with query parameters.
 * 
 * @example
 * buildTimingsUrl({ country: "Turkey", city: "Ankara", method: 13 }, "01-01-2023")
 * // Returns: "https://api.aladhan.com/v1/timingsByCity/01-01-2023?city=Ankara&country=Turkey&method=13"
 */
function buildTimingsUrl(settings, date) {
  const method = settings.method || DEFAULT_SETTINGS.method;
  const country = normalizeCountry(settings.country);
  const city = String(settings.city || DEFAULT_SETTINGS.city).trim();

  if (settings.latitude != null && settings.longitude != null) {
    return (
      `${API_BASE}/timings/${date}` +
      `?latitude=${encodeURIComponent(settings.latitude)}` +
      `&longitude=${encodeURIComponent(settings.longitude)}` +
      `&method=${encodeURIComponent(method)}`
    );
  }

  return (
    `${API_BASE}/timingsByCity/${date}` +
    `?city=${encodeURIComponent(city)}` +
    `&country=${encodeURIComponent(country)}` +
    `&method=${encodeURIComponent(method)}`
  );
}

/**
 * Fetches prayer timings from the Aladhan API.
 * 
 * @returns {Promise<Array>} A promise that resolves to an array of prayer timing objects.
 * Each object has properties: name (e.g., "fajr", "dhuhr"), time (string), and timezone (string).
 * 
 * @throws {Error} If the API request fails or returns invalid data.
 * 
 * @example
 * fetchVakitler().then(vakitler => console.log(vakitler));
 * // Returns: [
 * //   { name: "fajr", time: "05:30", timezone: "Europe/Istanbul" },
 * //   { name: "dhuhr", time: "12:30", timezone: "Europe/Istanbul" },
 * //   ...
 * // ]
 */
async function fetchVakitler() {
  const today = localToday();
  const { vakitler, vakitDate } = await browser.storage.local.get([
    "vakitler",
    "vakitDate"
  ]);

  if (vakitler && vakitDate === today) return vakitler;

  const settings = await getSettings();
  const url = buildTimingsUrl(settings, today);
  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(browser.i18n.getMessage("errorApiFailed"));
  }

  const data = await res.json();
  if (!data || data.code !== 200 || !data.data || !data.data.timings) {
    throw new Error(browser.i18n.getMessage("errorApiFailed"));
  }

  const timings = data.data.timings;
  const timezone = data.data.meta ? data.data.meta.timezone : undefined;

  const list = [
    { name: "fajr", time: cleanTime(timings.Fajr), timezone },
    { name: "dhuhr", time: cleanTime(timings.Dhuhr), timezone },
    { name: "asr", time: cleanTime(timings.Asr), timezone },
    { name: "maghrib", time: cleanTime(timings.Maghrib), timezone },
    { name: "isha", time: cleanTime(timings.Isha), timezone }
  ];

  await browser.storage.local.set({
    vakitler: list,
    vakitDate: today
  });

  return list;
}

/**
 * Cleans a time string by removing any text in parentheses and trimming whitespace.
 * 
 * @param {string} value - The time string to clean (e.g., "05:30 (12:00)").
 * @returns {string} The cleaned time string (e.g., "05:30").
 * 
 * @example
 * cleanTime("05:30 (12:00)")
 * // Returns: "05:30"
 * 
 * @example
 * cleanTime("05:30")
 * // Returns: "05:30"
 * 
 * @example
 * cleanTime("")
 * // Returns: ""
 */
function cleanTime(value) {
  return String(value == null ? "" : value)
    .replace(/\([^)]*\)/g, "")
    .trim();
}
