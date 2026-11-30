
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Clipboard from 'expo-clipboard';
import { COLORS } from '../../constants/theme';

const LANGUAGES = [
  'Tamil',
  'English',
  'Hindi',
  'Telugu',
  'Malayalam',
  'Kannada',
];

export default function CreateClassroom() {
  const router = useRouter();

  const [className, setClassName] = useState('');
  const [subject, setSubject] = useState('');
  const [language, setLanguage] = useState('Tamil');
  const [joinCode, setJoinCode] = useState('');

  const generateCode = () => {
    return Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase();
  };

  const handleCreateClass = () => {
    if (!className.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter a classroom name.'
      );
      return;
    }

    if (!subject.trim()) {
      Alert.alert(
        'Missing information',
        'Please enter a subject name.'
      );
      return;
    }

    const newCode = generateCode();
    setJoinCode(newCode);

    Alert.alert(
      'Classroom Created!',
      `Your classroom join code is: ${newCode}\n\nShare this code with your students.`
    );
  };

  const handleCopyCode = async () => {
    if (!joinCode) {
      return;
    }

    try {
      await Clipboard.setStringAsync(joinCode);

      Alert.alert(
        'Copied Successfully!',
        `Classroom code ${joinCode} has been copied. You can now share it with your students.`
      );
    } catch (error) {
      Alert.alert(
        'Copy Failed',
        'Unable to copy the classroom code. Please try again.'
      );
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Pressable onPress={() => router.back()}>
        <Text style={styles.backButton}>
          ← Back to Dashboard
        </Text>
      </Pressable>

      <Text style={styles.heading}>
        Create Classroom 🏫
      </Text>

      <Text style={styles.subtitle}>
        Set up your classroom and invite students to learn together.
      </Text>

      <View style={styles.card}>
        {/* CLASSROOM NAME */}
        <Text style={styles.label}>
          Classroom Name
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Example: Computer Science - A"
          placeholderTextColor="#94A3B8"
          value={className}
          onChangeText={setClassName}
        />

        {/* SUBJECT */}
        <Text style={styles.label}>
          Subject Name
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Example: Artificial Intelligence"
          placeholderTextColor="#94A3B8"
          value={subject}
          onChangeText={setSubject}
        />

        {/* TEACHING LANGUAGE */}
        <Text style={styles.label}>
          Teaching Language
        </Text>

        <View style={styles.languageContainer}>
          {LANGUAGES.map((item) => (
            <Pressable
              key={item}
              onPress={() => setLanguage(item)}
              style={[
                styles.languageButton,
                language === item && styles.selectedLanguage,
              ]}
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

        {/* GENERATE CODE */}
        <Pressable
          style={styles.createButton}
          onPress={handleCreateClass}
        >
          <Text style={styles.createButtonText}>
            Generate Classroom Code →
          </Text>
        </Pressable>

        {/* GENERATED CLASSROOM CODE */}
        {joinCode !== '' && (
          <View style={styles.codeContainer}>
            <Text style={styles.codeTitle}>
              Your Classroom Code
            </Text>

            <Text style={styles.code}>
              {joinCode}
            </Text>

            <Text style={styles.codeDescription}>
              Share this code with your students so they can join your classroom.
            </Text>

            {/* COPY BUTTON */}
            <Pressable
              style={styles.copyButton}
              onPress={handleCopyCode}
            >
              <Text style={styles.copyButtonText}>
                📋 Copy Classroom Code
              </Text>
            </Pressable>
          </View>
        )}
      </View>

      <Text style={styles.footer}>
        KuralClass AI - One classroom. Every language.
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

  backButton: {
    color: COLORS.primary,
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 25,
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: COLORS.navy,
  },

  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    lineHeight: 22,
    marginTop: 8,
    marginBottom: 24,
  },

  card: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.navy,
    marginBottom: 9,
    marginTop: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    padding: 14,
    fontSize: 15,
    color: COLORS.navy,
    backgroundColor: COLORS.white,
  },

  languageContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },

  languageButton: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 20,
    paddingVertical: 10,
    paddingHorizontal: 15,
    backgroundColor: COLORS.white,
  },

  selectedLanguage: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },

  languageText: {
    color: COLORS.navy,
    fontSize: 14,
  },

  selectedLanguageText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },

  createButton: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 28,
  },

  createButtonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 15,
  },

  codeContainer: {
    marginTop: 25,
    padding: 18,
    backgroundColor: '#E0F2F1',
    borderRadius: 12,
    alignItems: 'center',
  },

  codeTitle: {
    color: COLORS.navy,
    fontSize: 15,
    fontWeight: 'bold',
  },

  code: {
    fontSize: 30,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
    letterSpacing: 5,
    marginVertical: 12,
  },

  codeDescription: {
    color: COLORS.secondaryText,
    textAlign: 'center',
    lineHeight: 21,
    fontSize: 13,
  },

  copyButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 10,
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
  },

  copyButtonText: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: COLORS.secondaryText,
    marginTop: 25,
  },
});
