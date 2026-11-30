
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/theme';

const INITIAL_BOOKMARKS = [
  {
    id: '1',
    title: 'Introduction to Computer Science',
    subject: 'Computer Science',
    language: 'English',
  },
  {
    id: '2',
    title: 'Data Structures and Algorithms',
    subject: 'Programming',
    language: 'Tamil',
  },
  {
    id: '3',
    title: 'Database Management Systems',
    subject: 'DBMS',
    language: 'English',
  },
];

export default function BookmarksScreen() {
  const router = useRouter();

  const [bookmarks, setBookmarks] =
    useState(INITIAL_BOOKMARKS);

  const removeBookmark = (id: string) => {
    setBookmarks((previous) =>
      previous.filter((item) => item.id !== id)
    );
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>My Bookmarks 🔖</Text>

      <Text style={styles.subtitle}>
        Quickly access your important lessons.
      </Text>

      <Text style={styles.count}>
        {bookmarks.length} Saved Bookmarks
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {bookmarks.length === 0 ? (
          <Text style={styles.empty}>
            No bookmarks yet.
            {'\n'}Save important lessons to find them here.
          </Text>
        ) : (
          bookmarks.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.icon}>🔖</Text>

              <Text style={styles.noteTitle}>
                {item.title}
              </Text>

              <Text style={styles.subject}>
                {item.subject}
              </Text>

              <Text style={styles.language}>
                🌐 {item.language}
              </Text>

              <View style={styles.actions}>
                <Pressable
                  style={styles.openButton}
                  onPress={() =>
                    Alert.alert(
                      'Bookmarked Lesson',
                      `${item.title}\n\nActual lesson content will be connected in Phase 2.`
                    )
                  }
                >
                  <Text style={styles.buttonText}>
                    Open →
                  </Text>
                </Pressable>

                <Pressable
                  style={styles.removeButton}
                  onPress={() => removeBookmark(item.id)}
                >
                  <Text style={styles.removeText}>
                    Remove
                  </Text>
                </Pressable>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 22,
    paddingTop: 40,
  },
  back: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 22,
  },
  title: {
    fontSize: 27,
    color: COLORS.navy,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: 8,
  },
  count: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    marginVertical: 22,
  },
  card: {
    backgroundColor: COLORS.white,
    padding: 18,
    borderRadius: 17,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  icon: {
    fontSize: 30,
  },
  noteTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.navy,
    marginTop: 12,
  },
  subject: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: 7,
  },
  language: {
    fontSize: 14,
    color: COLORS.primaryDark,
    marginTop: 13,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 18,
  },
  openButton: {
    flex: 1,
    backgroundColor: COLORS.primary,
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  removeButton: {
    padding: 13,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.error,
    alignItems: 'center',
  },
  removeText: {
    color: COLORS.error,
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    marginTop: 60,
    color: COLORS.secondaryText,
    lineHeight: 25,
  },
});
