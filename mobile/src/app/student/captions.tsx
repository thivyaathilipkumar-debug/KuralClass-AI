
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/theme';

export default function CaptionsScreen() {
  const router = useRouter();

  const [language, setLanguage] = useState('English');

  const [isLive, setIsLive] = useState(false);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>Live Captions</Text>

      <Text style={styles.subtitle}>
        Understand your teacher in your preferred language.
      </Text>

      <View style={styles.statusCard}>
        <Text style={styles.statusEmoji}>🎙️</Text>
        <Text style={styles.statusTitle}>
          {isLive ? 'Lecture Active' : 'Waiting for Lecture'}
        </Text>
        <Text style={styles.statusDescription}>
          {isLive
            ? 'Demo mode is active'
            : 'Join a classroom to access live captions.'}
        </Text>
      </View>

      <Text style={styles.label}>Choose Your Language</Text>

      <View style={styles.languageContainer}>
        {['English', 'Tamil', 'Hindi'].map((item) => (
          <Pressable
            key={item}
            style={[
              styles.languageButton,
              language === item && styles.selectedLanguage,
            ]}
            onPress={() => setLanguage(item)}
          >
            <Text
              style={[
                styles.languageText,
                language === item && styles.selectedLanguageText,
              ]}
            >
              {item}
            </Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Lecture Captions</Text>

      <ScrollView style={styles.captionCard}>
        {isLive ? (
          <>
            <Text style={styles.captionHeading}>
              Selected language: {language}
            </Text>
            <Text style={styles.captionText}>
              Your translated lecture captions will appear here once
              the live transcription service is connected.
            </Text>
          </>
        ) : (
          <Text style={styles.emptyText}>
            No live captions available yet.
          </Text>
        )}
      </ScrollView>

      <Pressable
        style={styles.button}
        onPress={() => setIsLive(!isLive)}
      >
        <Text style={styles.buttonText}>
          {isLive ? 'Stop Demo' : 'Start Demo'} →
        </Text>
      </Pressable>

      <Text style={styles.footer}>
        Live transcription and AI translation will be connected in Phase 2.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 22,
    paddingTop: 45,
  },
  back: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 25,
  },
  title: {
    fontSize: 28,
    color: COLORS.navy,
    fontWeight: 'bold',
  },
  subtitle: {
    color: COLORS.secondaryText,
    fontSize: 14,
    marginTop: 8,
    lineHeight: 21,
  },
  statusCard: {
    backgroundColor: '#E1F5F2',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    marginTop: 25,
  },
  statusEmoji: {
    fontSize: 42,
  },
  statusTitle: {
    fontSize: 20,
    color: COLORS.navy,
    fontWeight: 'bold',
    marginTop: 10,
  },
  statusDescription: {
    color: COLORS.secondaryText,
    textAlign: 'center',
    marginTop: 8,
  },
  label: {
    fontSize: 16,
    color: COLORS.navy,
    fontWeight: 'bold',
    marginTop: 25,
    marginBottom: 12,
  },
  languageContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  languageButton: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    padding: 13,
    alignItems: 'center',
  },
  selectedLanguage: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  languageText: {
    color: COLORS.navy,
    fontWeight: '600',
  },
  selectedLanguageText: {
    color: COLORS.white,
  },
  captionCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 15,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  captionHeading: {
    fontSize: 15,
    color: COLORS.primary,
    fontWeight: 'bold',
  },
  captionText: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 26,
    marginTop: 15,
  },
  emptyText: {
    color: COLORS.secondaryText,
    textAlign: 'center',
    marginTop: 30,
  },
  button: {
    backgroundColor: COLORS.primary,
    borderRadius: 13,
    padding: 16,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    textAlign: 'center',
    color: COLORS.secondaryText,
    fontSize: 11,
    marginTop: 15,
    marginBottom: 8,
  },
});
