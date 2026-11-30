
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../constants/theme';

export default function WelcomeScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        {/* App Logo */}
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>K</Text>
        </View>

        {/* App Name */}
        <Text style={styles.appName}>
          KuralClass AI
        </Text>

        <Text style={styles.tagline}>
          One classroom. Every language.
          {'\n'}Learn anytime.
        </Text>

        {/* Illustration Placeholder */}
        <View style={styles.illustration}>
          <Text style={styles.bookEmoji}>📚</Text>
          <Text style={styles.translateEmoji}>🌍</Text>
        </View>

        {/* Description */}
        <Text style={styles.heading}>
          Learn Without Language Barriers
        </Text>

        <Text style={styles.description}>
          Understand every lecture in your
          preferred language. Save notes,
          revise lessons and learn better.
        </Text>

        {/* Get Started */}
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.primaryButtonText}>
            Get Started →
          </Text>
        </Pressable>

        {/* Login */}
        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push('/login')}
        >
          <Text style={styles.secondaryButtonText}>
            Already have an account? Login
          </Text>
        </Pressable>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },

  logoCircle: {
    width: 82,
    height: 82,
    borderRadius: 25,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },

  logoText: {
    fontSize: 45,
    fontWeight: 'bold',
    color: COLORS.white,
  },

  appName: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.navy,
  },

  tagline: {
    fontSize: 15,
    color: COLORS.secondaryText,
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 24,
  },

  illustration: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 230,
    height: 160,
    backgroundColor: '#E1F5F2',
    borderRadius: 30,
    marginVertical: 35,
    gap: 25,
  },

  bookEmoji: {
    fontSize: 65,
  },

  translateEmoji: {
    fontSize: 55,
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    color: COLORS.navy,
    textAlign: 'center',
  },

  description: {
    fontSize: 15,
    color: COLORS.secondaryText,
    textAlign: 'center',
    lineHeight: 24,
    marginTop: 12,
    marginBottom: 30,
  },

  primaryButton: {
    backgroundColor: COLORS.primary,
    width: '100%',
    paddingVertical: 17,
    borderRadius: 15,
    alignItems: 'center',
  },

  primaryButtonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: 'bold',
  },

  secondaryButton: {
    marginTop: 22,
    padding: 10,
  },

  secondaryButtonText: {
    color: COLORS.primaryDark,
    fontSize: 14,
    fontWeight: '600',
  },
});
