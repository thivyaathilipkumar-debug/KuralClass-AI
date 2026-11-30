
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/theme';

export default function JoinClassScreen() {
  const router = useRouter();
  const [classCode, setClassCode] = useState('');

  const handleJoin = () => {
    if (!classCode.trim()) {
      Alert.alert('Missing Code', 'Please enter your classroom code.');
      return;
    }

    Alert.alert(
      'Classroom Code Entered',
      'Classroom verification will be connected to the backend in Phase 2.'
    );
  };

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.emoji}>🏫</Text>

      <Text style={styles.title}>Join Classroom</Text>

      <Text style={styles.subtitle}>
        Enter the classroom code shared by your teacher.
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Classroom Code</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: KURAL123"
          placeholderTextColor="#94A3B8"
          autoCapitalize="characters"
          value={classCode}
          onChangeText={setClassCode}
        />

        <Pressable
          style={styles.button}
          onPress={handleJoin}
        >
          <Text style={styles.buttonText}>
            Join Class →
          </Text>
        </Pressable>
      </View>

      <Text style={styles.note}>
        Don't have a classroom code?
        {'\n'}Ask your teacher to share it with you.
      </Text>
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
    position: 'absolute',
    top: -190,
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },
  emoji: {
    fontSize: 65,
    textAlign: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.navy,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.secondaryText,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 23,
  },
  card: {
    backgroundColor: COLORS.white,
    padding: 22,
    borderRadius: 20,
    marginTop: 35,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.text,
    marginBottom: 12,
  },
  input: {
    height: 55,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    paddingHorizontal: 15,
    color: COLORS.text,
    fontSize: 16,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 22,
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
    fontSize: 16,
  },
  note: {
    textAlign: 'center',
    color: COLORS.secondaryText,
    fontSize: 14,
    lineHeight: 23,
    marginTop: 28,
  },
});
