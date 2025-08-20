import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Image,
  Platform,
  RefreshControl,
  TextInput,
  TouchableOpacity,
} from "react-native";
import { fetchNews } from "../services/newsApi";
import { saveArticlesToCache, loadCachedArticles } from "../storage/newsStorage";
import { saveBookmarks, loadBookmarks } from "../storage/bookmarkStorage";
import { FontAwesome } from "@expo/vector-icons";

export default function HomeScreen({ isDark }) {
  const [news, setNews] = useState([]);
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Define colors based on theme mode
  const colors = {
    background: isDark ? "#121212" : "#ffffff",
    surface: isDark ? "#333333" : "#f6f6f6",
    text: isDark ? "#ffffff" : "#000000",
    placeholder: isDark ? "#aaaaaa" : "#666666",
    primary: isDark ? "#bb86fc" : "#6200ee",
    accent: isDark ? "#03dac6" : "#03dac4",
    disabled: isDark ? "#555555" : "#cccccc",
    iconActive: isDark ? "#bb86fc" : "#6200ee",
    iconInactive: isDark ? "#bbbbbb" : "#888888",
  };

  useEffect(() => {
    (async () => {
      const cachedArticles = await loadCachedArticles();
      const savedBookmarks = await loadBookmarks();
      setBookmarks(savedBookmarks);

      if (cachedArticles.length) {
        setNews(cachedArticles);
        setLoading(false);
      }
      loadNews();
    })();
  }, []);

  const loadNews = async () => {
    try {
      const articles = await fetchNews();
      if (Array.isArray(articles) && articles.length > 0) {
        setNews(articles);
        saveArticlesToCache(articles);
        setError(null);
      } else {
        setError("No articles found.");
      }
    } catch (e) {
      setError("Failed to fetch news.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadNews();
  };

  const toggleBookmark = (article) => {
    const exists = bookmarks.find((b) => b.url === article.url);
    let updated;
    if (exists) {
      updated = bookmarks.filter((b) => b.url !== article.url);
    } else {
      updated = [...bookmarks, article];
    }
    setBookmarks(updated);
    saveBookmarks(updated);
  };

  const filteredNews = news.filter((article) =>
    article.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading && !refreshing) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ color: colors.text }}>Loading news…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: "#FF5252", fontSize: 16 }}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <TextInput
        style={[
          styles.searchBar,
          {
            backgroundColor: colors.surface,
            color: colors.text,
            borderColor: colors.primary,
          },
        ]}
        placeholder="Search articles..."
        placeholderTextColor={colors.placeholder}
        value={searchQuery}
        onChangeText={setSearchQuery}
        autoCorrect={false}
        autoCapitalize="none"
        clearButtonMode="while-editing"
      />

      <FlatList
        data={filteredNews}
        keyExtractor={(item, idx) => item.url || String(idx)}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        renderItem={({ item }) => {
          const bookmarked = bookmarks.some((b) => b.url === item.url);
          return (
            <View style={[styles.card, { backgroundColor: colors.surface }]}>
              {item.urlToImage ? (
                <Image
                  source={{ uri: item.urlToImage }}
                  style={styles.thumbnail}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={[styles.noThumbnail, { backgroundColor: colors.disabled }]}
                />
              )}
              <View style={styles.textContainer}>
                <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.author, { color: colors.placeholder }]}>
                  {item.author ? `By: ${item.author}` : "By: Unknown Author"}
                </Text>
              </View>
              <TouchableOpacity onPress={() => toggleBookmark(item)} style={{ padding: 8 }}>
                <FontAwesome
                  name={bookmarked ? "bookmark" : "bookmark-o"}
                  size={24}
                  color={bookmarked ? colors.accent : colors.iconInactive}
                />
              </TouchableOpacity>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  searchBar: {
    height: 40,
    borderWidth: 1,
    marginHorizontal: 10,
    marginVertical: 8,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
  },
  card: {
    flexDirection: "row",
    paddingHorizontal: "5%",
    marginVertical: 6,
    marginHorizontal: 10,
    padding: 14,
    borderRadius: 8,
    elevation: 2,
    alignItems: "center",
    borderWidth: 0.5,
  },
  thumbnail: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
    backgroundColor: "#eee",
  },
  noThumbnail: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 6,
  },
  author: {
    fontSize: 14,
  },
});
