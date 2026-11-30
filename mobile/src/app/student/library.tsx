
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  TextInput,
  ScrollView,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../../constants/theme';

const NOTES = [
  {
    id: '1',
    title: 'Introduction to Computer Science',
    subject: 'Computer Science',
    language: 'English',
    date: 'Sample note',
  },
  {
    id: '2',
    title: 'Data Structures and Algorithms',
    subject: 'Programming',
    language: 'Tamil',
    date: 'Sample note',
  },
  {
    id: '3',
    title: 'Database Management Systems',
    subject: 'DBMS',
    language: 'English',
    date: 'Sample note',
  },
];

export default function LibraryScreen() {
  const router = useRouter();
  const [search, setSearch] = useState('');

  const filteredNotes = NOTES.filter((note) =>
    note.title.toLowerCase().includes(search.toLowerCase()) ||
    note.subject.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.title}>My Notes 📚</Text>

      <Text style={styles.subtitle}>
        Your saved classroom lessons in one place.
      </Text>

      <TextInput
        style={styles.search}
        placeholder="Search your notes..."
        placeholderTextColor="#94A3B8"
        value={search}
        onChangeText={setSearch}
      />

      <View style={styles.summary}>
        <Text style={styles.summaryText}>
          {filteredNotes.length} Sample Notes
        </Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {filteredNotes.map((note) => (
          <View key={note.id} style={styles.card}>
            <Text style={styles.icon}>📖</Text>

            <Text style={styles.noteTitle}>
              {note.title}
            </Text>

            <Text style={styles.subject}>
              {note.subject}
            </Text>

            <View style={styles.details}>
              <Text style={styles.language}>
                🌐 {note.language}
              </Text>
              <Text style={styles.date}>
                {note.date}
              </Text>
            </View>

            <Pressable
              style={styles.button}
              onPress={() =>
                Alert.alert(
                  'Sample Note',
                  `${note.title}\n\nActual lecture content will be loaded from the backend in Phase 2.`
                )
              }
            >
              <Text style={styles.buttonText}>
                Open Note →
              </Text>
            </Pressable>
          </View>
        ))}

        {filteredNotes.length === 0 && (
          <Text style={styles.empty}>
            No matching notes found.
          </Text>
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
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: COLORS.navy,
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.secondaryText,
    marginTop: 8,
    marginBottom: 22,
  },
  search: {
    backgroundColor: COLORS.white,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COLORS.border,
    height: 53,
    paddingHorizontal: 15,
    color: COLORS.text,
  },
  summary: {
    marginVertical: 18,
  },
  summaryText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: COLORS.primaryDark,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 18,
    marginBottom: 15,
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
    marginTop: 6,
  },
  details: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  language: {
    color: COLORS.primaryDark,
    fontSize: 13,
  },
  date: {
    color: COLORS.secondaryText,
    fontSize: 12,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 13,
    borderRadius: 11,
    marginTop: 17,
    alignItems: 'center',
  },
  buttonText: {
    color: COLORS.white,
    fontWeight: 'bold',
  },
  empty: {
    textAlign: 'center',
    color: COLORS.secondaryText,
    marginTop: 40,
  },
});
