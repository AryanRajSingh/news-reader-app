import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "news_articles_cache";

// Save articles locally as JSON string
export const saveArticlesToCache = async (articles) => {
  try {
    if (articles && Array.isArray(articles)) {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    }
  } catch (error) {
    console.error("Error saving articles to cache:", error);
  }
};

// Load cached articles from storage
export const loadCachedArticles = async () => {
  try {
    const cached = await AsyncStorage.getItem(STORAGE_KEY);
    return cached ? JSON.parse(cached) : [];
  } catch (error) {
    console.error("Error loading cached articles:", error);
    return [];
  }
};
