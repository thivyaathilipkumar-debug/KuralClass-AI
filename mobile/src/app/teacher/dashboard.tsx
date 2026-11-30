
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/theme';

export default function TeacherDashboard() {
  const router = useRouter();

  const showComingSoon = (feature: string) => {
    Alert.alert(
      feature,
      'This feature will be connected in a later phase.'
    );
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      showsVerticalScrollIndicator={false}
    >
      {/* HEADER */}
      <Text style={styles.logo}>KuralClass AI</Text>

      <Text style={styles.greeting}>
        Welcome, Teacher! 👋
      </Text>

      <Text style={styles.subtitle}>
        Teach, connect and share knowledge without language barriers.
      </Text>

      {/* CREATE CLASSROOM */}
      <View style={styles.card}>
        <Text style={styles.emoji}>🏫</Text>

        <Text style={styles.cardTitle}>
          Create Classroom
        </Text>

        <Text style={styles.description}>
          Create a classroom and invite students to join your lessons.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.push('/teacher/create-classroom')}
        >
          <Text style={styles.buttonText}>
            Create Class →
          </Text>
        </Pressable>
      </View>

      {/* LIVE LECTURE */}
      <View style={styles.card}>
        <Text style={styles.emoji}>🎙️</Text>

        <Text style={styles.cardTitle}>
          Start Live Lecture
        </Text>

        <Text style={styles.description}>
          Start teaching and share live translated captions with students.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => showComingSoon('Live Lecture')}
        >
          <Text style={styles.buttonText}>
            Start Lecture →
          </Text>
        </Pressable>
      </View>

      {/* TEACHING NOTES */}
      <View style={styles.card}>
        <Text style={styles.emoji}>📚</Text>

        <Text style={styles.cardTitle}>
          My Teaching Notes
        </Text>

        <Text style={styles.description}>
          Prepare, organize and save your lecture notes in your preferred language.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.push('/teacher/notes')}
        >
          <Text style={styles.buttonText}>
            Open Notes →
          </Text>
        </Pressable>
      </View>

      {/* FOOTER */}
      <Text style={styles.footer}>
        One classroom. Every language. Learn anytime.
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
    lineHeight: 22,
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
    fontSize: 32,
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: COLORS.navy,
    marginTop: 12,
  },

  description: {
    color: COLORS.secondaryText,
    marginTop: 7,
    fontSize: 14,
    lineHeight: 21,
  },

  button: {
    backgroundColor: COLORS.primary,
    padding: 14,
    borderRadius: 11,
    marginTop: 17,
    alignItems: 'center',
  },

  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 15,
  },

  footer: {
    textAlign: 'center',
    color: COLORS.secondaryText,
    marginTop: 12,
    marginBottom: 15,
  },
});
