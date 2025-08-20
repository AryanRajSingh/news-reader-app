export const fetchNews = async () => {
  const API_KEY = "4919962e3fef4df5b5c655cd4194a1d7"; // <-- Replace with your NewsAPI.org key
  const BASE_URL = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${API_KEY}`;

  try {
    const response = await fetch(BASE_URL);
    const json = await response.json();

    // Debugging -- check for API errors in the console
    if (json.status !== "ok" || !json.articles) {
      console.error("News API Error:", json);
      return [];
    }

    return Array.isArray(json.articles) ? json.articles : [];
  } catch (e) {
    console.error("Fetch error:", e);
    return [];
  }
};
