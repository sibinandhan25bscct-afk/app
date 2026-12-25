import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from './Button';
import { InputField } from './InputField';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { palette, radius, spacing, typography } from '../theme/tokens';
import { SupabaseSetupScreen } from './SupabaseSetupScreen';

interface AuthScreenProps {
  mode: 'login' | 'register';
  onSwitchMode: () => void;
  onBack: () => void;
  onContinue: () => void;
}

type Role = 'Administrator' | 'Trainer' | 'Adult Learner';

const roles: Role[] = ['Administrator', 'Trainer', 'Adult Learner'];

export function AuthScreen({
  mode,
  onSwitchMode,
  onBack,
  onContinue,
}: AuthScreenProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<Role>('Adult Learner');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [confirmation, setConfirmation] = useState<'verify' | 'complete' | null>(null);
  const isRegister = mode === 'register';

  const [showSetup, setShowSetup] = useState(false);

  if (!isSupabaseConfigured && !showSetup) {
    return (
      <SupabaseSetupScreen
        onBack={onBack}
        onConfigured={() => setShowSetup(true)}
      />
    );
  }

  if (!isSupabaseConfigured && showSetup) {
    return (
      <SupabaseSetupScreen
        onBack={onBack}
      />
    );
  }

  const validateEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const validateRegistration = () => {
    if (name.trim().length < 2) return 'Enter your full name (at least 2 characters).';
    if (!validateEmail(email)) return 'Enter a valid email address.';
    if (!/^[+\d][\d\s()-]{7,15}$/.test(mobile.trim()))
      return 'Enter a valid mobile number.';
    if (password.length < 8) return 'Password must be at least 8 characters.';
    if (!/[A-Za-z]/.test(password) || !/\d/.test(password))
      return 'Password must contain at least one letter and one number.';
    if (password !== confirmPassword) return 'Password confirmation does not match.';
    if (!roles.includes(role)) return 'Select a user role.';
    return '';
  };

  const submit = async () => {
    setError('');
    if (!isSupabaseConfigured || !supabase) {
      setError('Supabase is not configured. Add the project URL and anon key to your app environment.');
      return;
    }

    if (isRegister) {
      const validationError = validateRegistration();
      if (validationError) {
        setError(validationError);
        return;
      }
    } else if (!validateEmail(email)) {
      setError('Enter a valid email address.');
      return;
    } else if (!password) {
      setError('Enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      if (isRegister) {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              full_name: name.trim(),
              mobile_number: mobile.trim(),
              role,
            },
          },
        });

        if (signUpError) {
          const duplicate =
            /already registered|already exists|user already|duplicate/i.test(signUpError.message);
          setError(duplicate
            ? 'An account with this email already exists. Login or use another email.'
            : signUpError.message);
          return;
        }

        if (data.user?.identities && data.user.identities.length === 0) {
          setError('An account with this email already exists. Login or use another email.');
          return;
        }

        setConfirmation(data.session ? 'complete' : 'verify');
      } else {
        const { error: loginError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (loginError) {
          setError(loginError.message === 'Invalid login credentials'
            ? 'Email or password is incorrect.'
            : loginError.message);
          return;
        }
        onContinue();
      }
    } catch {
      setError('Unable to connect to AdultPulse. Check your internet connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmation) {
    const needsVerification = confirmation === 'verify';
    return (
      <View style={styles.screen}>
        <View style={styles.confirmation}>
          <View style={styles.confirmationIcon}><Text style={styles.confirmationIconText}>✓</Text></View>
          <Text style={styles.title}>{needsVerification ? 'Check your email' : 'Registration complete'}</Text>
          <Text style={styles.subtitle}>
            {needsVerification
              ? `A confirmation link was sent to ${email.trim()}. Confirm your email, then login to AdultPulse.`
              : 'Your AdultPulse account was created successfully.'}
          </Text>
          <Button
            label={needsVerification ? 'Go to Login' : 'Continue'}
            onPress={needsVerification ? onSwitchMode : onContinue}
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.backLink}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>{isRegister ? 'Create your account' : 'Welcome back'}</Text>
        <Text style={styles.subtitle}>
          {isRegister
            ? 'All fields are required. Passwords are securely managed by Supabase.'
            : 'Login to continue learning.'}
        </Text>

        <View style={styles.form}>
          {isRegister && (
            <InputField label="Full name" value={name} onChangeText={setName} placeholder="Enter your full name" />
          )}
          <InputField
            label="Email address"
            value={email}
            onChangeText={setEmail}
            placeholder="name@example.com"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {isRegister && (
            <InputField
              label="Mobile number"
              value={mobile}
              onChangeText={setMobile}
              placeholder="+1 555 123 4567"
              keyboardType="phone-pad"
            />
          )}
          <InputField
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder={isRegister ? 'At least 8 characters' : 'Enter your password'}
            secureTextEntry
          />
          {isRegister && (
            <InputField
              label="Confirm password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Re-enter your password"
              secureTextEntry
            />
          )}
          {isRegister && (
            <View style={styles.roleSection}>
              <Text style={styles.roleLabel}>User role</Text>
              <View style={styles.roles}>
                {roles.map((item) => (
                  <Pressable
                    key={item}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: role === item }}
                    onPress={() => setRole(item)}
                    style={[styles.roleOption, role === item && styles.roleOptionSelected]}
                  >
                    <Text style={[styles.roleText, role === item && styles.roleTextSelected]}>{item}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}
        </View>

        {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}

        <View style={styles.actions}>
          <Button label={submitting ? 'Please wait...' : isRegister ? 'Register' : 'Login'} onPress={submit} disabled={submitting} />
          <Pressable accessibilityRole="button" onPress={onSwitchMode}>
            <Text style={styles.switchText}>
              {isRegister ? 'Already have an account? Login' : 'New to AdultPulse? Register'}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: palette.background, paddingHorizontal: 24, paddingTop: 28 },
  scrollContent: { paddingBottom: 36 },
  backLink: { minHeight: 44, justifyContent: 'center' },
  backText: { color: palette.navy700, fontSize: typography.label, fontWeight: '700' },
  title: { color: palette.navy900, fontSize: 32, fontWeight: '800', marginTop: 18 },
  subtitle: { color: palette.gray700, fontSize: typography.body, marginTop: spacing.sm, lineHeight: 22 },
  form: { gap: spacing.lg, marginTop: 28 },
  roleSection: { gap: spacing.sm },
  roleLabel: { color: palette.gray900, fontSize: typography.label, fontWeight: '700' },
  roles: { gap: spacing.sm },
  roleOption: { minHeight: 48, borderRadius: radius.md, borderWidth: 1, borderColor: palette.gray300, backgroundColor: palette.white, justifyContent: 'center', paddingHorizontal: spacing.lg },
  roleOptionSelected: { borderColor: palette.cyan500, backgroundColor: palette.cyan100 },
  roleText: { color: palette.gray700, fontSize: typography.label, fontWeight: '700' },
  roleTextSelected: { color: palette.navy800 },
  error: { color: palette.danger, fontSize: typography.label, lineHeight: 20, marginTop: spacing.lg },
  actions: { gap: spacing.lg, marginTop: 28 },
  switchText: { color: palette.navy700, fontSize: typography.label, fontWeight: '700', textAlign: 'center' },
  confirmation: { flex: 1, justifyContent: 'center', gap: spacing.lg },
  confirmationIcon: { width: 72, height: 72, borderRadius: 36, backgroundColor: palette.cyan100, alignItems: 'center', justifyContent: 'center' },
  confirmationIconText: { color: palette.navy800, fontSize: 34, fontWeight: '800' },
});
