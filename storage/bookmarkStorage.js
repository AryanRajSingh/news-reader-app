import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "bookmarked_articles";

export const saveBookmarks = async (bookmarks) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
  } catch (error) {
    console.error("Saving bookmarks error:", error);
  }
};

export const loadBookmarks = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : [];
  } catch (error) {
    console.error("Loading bookmarks error:", error);
    return [];
  }
};
