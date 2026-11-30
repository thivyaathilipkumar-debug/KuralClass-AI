
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../../constants/theme';

type ErrorMessageProps = {
  message: string;
};

export default function ErrorMessage({
  message,
}: ErrorMessageProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>⚠️</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FEE2E2',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.error,
    marginVertical: 10,
  },
  icon: {
    fontSize: 20,
    marginBottom: 5,
  },
  message: {
    color: COLORS.error,
    fontSize: 14,
    fontWeight: '500',
  },
});
