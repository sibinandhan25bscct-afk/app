import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Button } from './Button';
import { InputField } from './InputField';
import { palette, spacing, typography } from '../theme/tokens';

interface AuthScreenProps {
  mode: 'login' | 'register';
  onSwitchMode: () => void;
  onBack: () => void;
  onContinue: () => void;
}

export function AuthScreen({
  mode,
  onSwitchMode,
  onBack,
  onContinue,
}: AuthScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const isRegister = mode === 'register';

  return (
    <View style={styles.screen}>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.backLink}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>
      <Text style={styles.title}>{isRegister ? 'Create your account' : 'Welcome back'}</Text>
      <Text style={styles.subtitle}>
        {isRegister
          ? 'Start your AdultPulse learning journey.'
          : 'Login to continue learning.'}
      </Text>

      <View style={styles.form}>
        {isRegister && (
          <InputField
            label="Full name"
            value={name}
            onChangeText={setName}
            placeholder="Enter your full name"
          />
        )}
        <InputField
          label="Email"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
        />
        <InputField
          label="Password"
          value={password}
          onChangeText={setPassword}
          placeholder="Enter your password"
          secureTextEntry
        />
      </View>

      <View style={styles.actions}>
        <Button label={isRegister ? 'Register' : 'Login'} onPress={onContinue} />
        <Pressable accessibilityRole="button" onPress={onSwitchMode}>
          <Text style={styles.switchText}>
            {isRegister ? 'Already have an account? Login' : 'New to AdultPulse? Register'}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  backLink: {
    minHeight: 44,
    justifyContent: 'center',
  },
  backText: {
    color: palette.navy700,
    fontSize: typography.label,
    fontWeight: '700',
  },
  title: {
    color: palette.navy900,
    fontSize: 32,
    fontWeight: '800',
    marginTop: 28,
  },
  subtitle: {
    color: palette.gray700,
    fontSize: typography.body,
    marginTop: spacing.sm,
  },
  form: {
    gap: spacing.lg,
    marginTop: 40,
  },
  actions: {
    gap: spacing.lg,
    marginTop: 'auto',
    paddingBottom: 36,
  },
  switchText: {
    color: palette.navy700,
    fontSize: typography.label,
    fontWeight: '700',
    textAlign: 'center',
  },
});
