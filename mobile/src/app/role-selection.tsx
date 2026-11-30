
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { COLORS } from '../constants/theme';

export default function RoleSelectionScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const initialRole =
    params.role === 'teacher' ? 'teacher' : 'student';

  const [role, setRole] = useState<'teacher' | 'student'>(
    initialRole
  );

  const handleContinue = () => {
    Alert.alert(
      'Role Selected',
      `You selected ${role}. Your dashboard will open next.`,
      [
        {
          text: 'Continue',
          onPress: () =>
            router.replace(
              role === 'teacher'
                ? '/teacher/dashboard'
                : '/student/dashboard'
            ),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <View style={styles.logo}>
        <Text style={styles.logoText}>K</Text>
      </View>

      <Text style={styles.title}>Choose Your Role</Text>

      <Text style={styles.subtitle}>
        How will you use KuralClass AI?
      </Text>

      <Pressable
        style={[
          styles.card,
          role === 'teacher' && styles.selectedCard,
        ]}
        onPress={() => setRole('teacher')}
      >
        <Text style={styles.emoji}>👩‍🏫</Text>
        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>Teacher</Text>
          <Text style={styles.cardDescription}>
            Create classrooms, conduct lectures
            and share notes.
          </Text>
        </View>
        <Text style={styles.radio}>
          {role === 'teacher' ? '●' : '○'}
        </Text>
      </Pressable>

      <Pressable
        style={[
          styles.card,
          role === 'student' && styles.selectedCard,
        ]}
        onPress={() => setRole('student')}
      >
        <Text style={styles.emoji}>🎓</Text>
        <View style={styles.cardText}>
          <Text style={styles.cardTitle}>Student</Text>
          <Text style={styles.cardDescription}>
            Join classes, read live captions
            and revise your notes.
          </Text>
        </View>
        <Text style={styles.radio}>
          {role === 'student' ? '●' : '○'}
        </Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={handleContinue}
      >
        <Text style={styles.buttonText}>
          Continue →
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 25,
    justifyContent: 'center',
  },
  back: {
    color: COLORS.primary,
    fontSize: 16,
    marginBottom: 35,
  },
  logo: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 25,
  },
  logoText: {
    fontSize: 36,
    color: COLORS.white,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 28,
    color: COLORS.navy,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.secondaryText,
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 35,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
  },
  selectedCard: {
    borderColor: COLORS.primary,
    borderWidth: 2,
    backgroundColor: '#E1F5F2',
  },
  emoji: {
    fontSize: 38,
    marginRight: 15,
  },
  cardText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: COLORS.navy,
  },
  cardDescription: {
    fontSize: 13,
    color: COLORS.secondaryText,
    marginTop: 5,
    lineHeight: 19,
  },
  radio: {
    fontSize: 24,
    color: COLORS.primary,
    marginLeft: 8,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 17,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: 'bold',
  },
});
