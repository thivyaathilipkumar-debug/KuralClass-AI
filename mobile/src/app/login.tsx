
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS } from '../constants/theme';

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Missing details', 'Please enter your email and password.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email.trim())) {
      Alert.alert('Invalid email', 'Please enter a valid email address.');
      return;
    }

    Alert.alert(
      'Login UI ready',
      'Your login screen is working. Real authentication will be connected with Supabase in Phase 2.'
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.topSection}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>← Back</Text>
          </Pressable>

          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>K</Text>
          </View>

          <Text style={styles.appName}>KuralClass AI</Text>
          <Text style={styles.tagline}>
            One classroom. Every language.
          </Text>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.heading}>Welcome Back!</Text>

          <Text style={styles.description}>
            Login to continue your learning journey.
          </Text>

          <Text style={styles.label}>Email Address</Text>

          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#94A3B8"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />

          <Text style={styles.label}>Password</Text>

          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter your password"
              placeholderTextColor="#94A3B8"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <Pressable
              onPress={() => setShowPassword(!showPassword)}
            >
              <Text style={styles.showPassword}>
                {showPassword ? 'Hide' : 'Show'}
              </Text>
            </Pressable>
          </View>

          <Pressable
            style={styles.forgotButton}
            onPress={() =>
              Alert.alert(
                'Forgot Password',
                'Password recovery will be connected with Supabase in Phase 2.'
              )
            }
          >
            <Text style={styles.forgotText}>Forgot Password?</Text>
          </Pressable>

          <Pressable
            style={styles.loginButton}
            onPress={handleLogin}
          >
            <Text style={styles.loginButtonText}>Login →</Text>
          </Pressable>

          <View style={styles.signupContainer}>
            <Text style={styles.signupText}>
              Don't have an account?{' '}
            </Text>

            <Pressable onPress={() => router.push('/signup')}>
              <Text style={styles.signupLink}>Sign Up</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.footer}>
          Learn without language barriers.
        </Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingTop: 35,
    paddingBottom: 25,
  },

  topSection: {
    alignItems: 'center',
    marginBottom: 35,
  },

  backButton: {
    alignSelf: 'flex-start',
    marginBottom: 25,
    paddingVertical: 8,
  },

  backText: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '600',
  },

  logoCircle: {
    width: 65,
    height: 65,
    borderRadius: 20,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoText: {
    color: COLORS.white,
    fontSize: 36,
    fontWeight: 'bold',
  },

  appName: {
    fontSize: 25,
    fontWeight: 'bold',
    color: COLORS.navy,
    marginTop: 12,
  },

  tagline: {
    color: COLORS.secondaryText,
    fontSize: 14,
    marginTop: 6,
  },

  formSection: {
    width: '100%',
  },

  heading: {
    fontSize: 29,
    fontWeight: 'bold',
    color: COLORS.navy,
  },

  description: {
    fontSize: 15,
    color: COLORS.secondaryText,
    marginTop: 9,
    marginBottom: 30,
  },

  label: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.text,
    marginBottom: 9,
    marginTop: 16,
  },

  input: {
    height: 56,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    paddingHorizontal: 16,
    fontSize: 15,
    color: COLORS.text,
  },

  passwordContainer: {
    height: 56,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },

  passwordInput: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
  },

  showPassword: {
    color: COLORS.primary,
    fontWeight: '600',
    padding: 8,
  },

  forgotButton: {
    alignSelf: 'flex-end',
    marginTop: 15,
  },

  forgotText: {
    color: COLORS.primaryDark,
    fontSize: 14,
    fontWeight: '600',
  },

  loginButton: {
    height: 56,
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },

  loginButtonText: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: 'bold',
  },

  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 28,
  },

  signupText: {
    color: COLORS.secondaryText,
    fontSize: 14,
  },

  signupLink: {
    color: COLORS.primaryDark,
    fontSize: 14,
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: COLORS.secondaryText,
    fontSize: 12,
    marginTop: 40,
  },
});
