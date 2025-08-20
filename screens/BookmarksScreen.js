import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  TouchableOpacity,
} from "react-native";
import { saveBookmarks, loadBookmarks } from "../storage/bookmarkStorage";
import { FontAwesome } from "@expo/vector-icons";

export default function BookmarksScreen({ isDark }) {
  const [bookmarks, setBookmarks] = useState([]);

  const colors = {
    background: isDark ? "#121212" : "#ffffff",
    surface: isDark ? "#333333" : "#f6f6f6",
    text: isDark ? "#ffffff" : "#000000",
    placeholder: isDark ? "#aaaaaa" : "#666666",
    accent: isDark ? "#03dac6" : "#03dac4",
    disabled: isDark ? "#555555" : "#cccccc",
  };

  useEffect(() => {
    (async () => {
      const saved = await loadBookmarks();
      setBookmarks(saved);
    })();
  }, []);

  const removeBookmark = (article) => {
    const updated = bookmarks.filter((b) => b.url !== article.url);
    setBookmarks(updated);
    saveBookmarks(updated);
  };

  if (bookmarks.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text }}>No bookmarks yet.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <FlatList
        data={bookmarks}
        keyExtractor={(item, idx) => item.url || String(idx)}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: colors.surface }]}>
            {item.urlToImage ? (
              <Image
                source={{ uri: item.urlToImage }}
                style={styles.thumbnail}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.noThumbnail, { backgroundColor: colors.disabled }]} />
            )}
            <View style={styles.textContainer}>
              <Text style={[styles.title, { color: colors.text }]}>{item.title}</Text>
              <Text style={[styles.author, { color: colors.placeholder }]}>
                {item.author ? `By: ${item.author}` : "By: Unknown Author"}
              </Text>
            </View>
            <TouchableOpacity onPress={() => removeBookmark(item)} style={{ padding: 8 }}>
              <FontAwesome name="trash" size={24} color={colors.disabled} />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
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
