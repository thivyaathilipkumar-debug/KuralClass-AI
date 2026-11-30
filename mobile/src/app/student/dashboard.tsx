
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/theme';

export default function StudentDashboard() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.logo}>KuralClass AI</Text>

      <Text style={styles.greeting}>
        Welcome, Student! 👋
      </Text>

      <Text style={styles.subtitle}>
        Learn, understand and revise every lesson.
      </Text>

      {/* JOIN CLASSROOM */}
      <View style={styles.card}>
        <Text style={styles.emoji}>🏫</Text>
        <Text style={styles.cardTitle}>Join Classroom</Text>

        <Text style={styles.description}>
          Enter your classroom code to join a class.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.push('/student/join-class')}
        >
          <Text style={styles.buttonText}>Join Class →</Text>
        </Pressable>
      </View>

      {/* LIVE CAPTIONS */}
      <View style={styles.card}>
        <Text style={styles.emoji}>🎧</Text>
        <Text style={styles.cardTitle}>Live Captions</Text>

        <Text style={styles.description}>
          Understand lectures in your preferred language.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.push('/student/captions')}
        >
          <Text style={styles.buttonText}>View Captions →</Text>
        </Pressable>
      </View>

      {/* MY NOTES */}
      <View style={styles.card}>
        <Text style={styles.emoji}>📖</Text>
        <Text style={styles.cardTitle}>My Notes</Text>

        <Text style={styles.description}>
          Read and revise your lecture notes.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.push('/student/library')}
        >
          <Text style={styles.buttonText}>Open Library →</Text>
        </Pressable>
      </View>

      {/* MY BOOKMARKS */}
      <View style={styles.card}>
        <Text style={styles.emoji}>🔖</Text>
        <Text style={styles.cardTitle}>My Bookmarks</Text>

        <Text style={styles.description}>
          Quickly access your important saved lessons.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.push('/student/bookmarks')}
        >
          <Text style={styles.buttonText}>
            View Bookmarks →
          </Text>
        </Pressable>
      </View>

      <Text style={styles.footer}>
        Learn without language barriers.
      </Text>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  container: {
    flexGrow: 1,
    padding: 22,
    paddingTop: 55,
    paddingBottom: 40,
  },
  logo: {
    fontSize: 23,
    fontWeight: 'bold',
    color: COLORS.primary,
  },
  greeting: {
    fontSize: 26,
    fontWeight: 'bold',
    color: COLORS.navy,
    marginTop: 25,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: 8,
    marginBottom: 25,
  },
  card: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  emoji: {
    fontSize: 30,
  },
  cardTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.navy,
    marginTop: 10,
  },
  description: {
    color: COLORS.secondaryText,
    marginTop: 6,
    fontSize: 14,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 13,
    borderRadius: 11,
    marginTop: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: COLORS.secondaryText,
    marginTop: 10,
    marginBottom: 15,
  },
});
