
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
import { COLORS } from '../../constants/theme';

type TeachingNote = {
  id: string;
  subject: string;
  topic: string;
  language: string;
  content: string;
};

const LANGUAGES = ['Tamil', 'English', 'Hindi', 'Telugu', 'Malayalam'];

export default function TeacherNotes() {
  const router = useRouter();

  const [subject, setSubject] = useState('');
  const [topic, setTopic] = useState('');
  const [language, setLanguage] = useState('Tamil');
  const [content, setContent] = useState('');
  const [notes, setNotes] = useState<TeachingNote[]>([]);

  const saveNote = () => {
    if (!subject.trim() || !topic.trim() || !content.trim()) {
      Alert.alert('Missing details', 'Please fill in subject, topic and notes.');
      return;
    }

    const newNote: TeachingNote = {
      id: Date.now().toString(),
      subject: subject.trim(),
      topic: topic.trim(),
      language,
      content: content.trim(),
    };

    setNotes(previous => [newNote, ...previous]);
    setSubject('');
    setTopic('');
    setContent('');
    Alert.alert('Success', 'Your teaching note was added.');
  };

  const deleteNote = (id: string) => {
    Alert.alert('Delete note', 'Are you sure you want to delete this note?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => setNotes(previous => previous.filter(note => note.id !== id)),
      },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </Pressable>

      <Text style={styles.heading}>My Teaching Notes</Text>
      <Text style={styles.subtitle}>
        Save lesson notes for future reference.
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Subject</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Mathematics"
          value={subject}
          onChangeText={setSubject}
        />

        <Text style={styles.label}>Topic</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Algebra"
          value={topic}
          onChangeText={setTopic}
        />

        <Text style={styles.label}>Teaching language</Text>
        <View style={styles.languages}>
          {LANGUAGES.map(item => (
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

        <Text style={styles.label}>Note content</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Write your teaching notes here..."
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <Pressable style={styles.saveButton} onPress={saveNote}>
          <Text style={styles.saveText}>Save Teaching Note</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>Saved Notes ({notes.length})</Text>

      {notes.length === 0 ? (
        <Text style={styles.empty}>No notes saved yet. Add your first note above.</Text>
      ) : (
        notes.map(note => (
          <View key={note.id} style={styles.noteCard}>
            <Text style={styles.noteSubject}>{note.subject}</Text>
            <Text style={styles.noteTopic}>{note.topic}</Text>
            <Text style={styles.noteLanguage}>Language: {note.language}</Text>
            <Text style={styles.noteContent}>{note.content}</Text>
            <Pressable onPress={() => deleteNote(note.id)}>
              <Text style={styles.delete}>Delete note</Text>
            </Pressable>
          </View>
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: 20, paddingBottom: 40 },
  back: { color: COLORS.primary, fontSize: 16, marginBottom: 20 },
  heading: { fontSize: 28, fontWeight: 'bold', color: COLORS.text },
  subtitle: { fontSize: 15, color: COLORS.secondaryText, marginTop: 8, marginBottom: 22 },
  form: { backgroundColor: COLORS.white, padding: 18, borderRadius: 16 },
  label: { fontSize: 14, fontWeight: '600', color: COLORS.text, marginBottom: 8, marginTop: 12 },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 10, padding: 13, fontSize: 15, color: COLORS.text },
  textArea: { height: 130 },
  languages: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  languageButton: { borderWidth: 1, borderColor: COLORS.border, paddingHorizontal: 12, paddingVertical: 9, borderRadius: 20 },
  selectedLanguage: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  languageText: { color: COLORS.text, fontSize: 13 },
  selectedLanguageText: { color: COLORS.white, fontWeight: 'bold' },
  saveButton: { backgroundColor: COLORS.primary, padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 20 },
  saveText: { color: COLORS.white, fontWeight: 'bold', fontSize: 16 },
  sectionTitle: { fontSize: 21, fontWeight: 'bold', color: COLORS.text, marginTop: 28, marginBottom: 12 },
  empty: { color: COLORS.secondaryText, fontSize: 14, marginTop: 8 },
  noteCard: { backgroundColor: COLORS.white, borderRadius: 14, padding: 16, marginBottom: 12 },
  noteSubject: { fontSize: 18, fontWeight: 'bold', color: COLORS.text },
  noteTopic: { fontSize: 15, color: COLORS.primary, marginTop: 5 },
  noteLanguage: { fontSize: 13, color: COLORS.secondaryText, marginTop: 8 },
  noteContent: { fontSize: 14, color: COLORS.text, marginTop: 10, lineHeight: 21 },
  delete: { color: COLORS.error, fontWeight: '600', marginTop: 14 },
});
