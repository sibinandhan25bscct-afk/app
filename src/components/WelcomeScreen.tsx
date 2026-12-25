import { Animated, StyleSheet, Text, View } from 'react-native';
import { useEffect, useState } from 'react';
import { Button } from './Button';
import { palette, spacing, typography } from '../theme/tokens';

interface WelcomeScreenProps {
  onContinue: () => void;
}

export function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  const [opacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(opacity, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [opacity]);

  return (
    <Animated.View style={[styles.container, { opacity }]}>
      <View style={styles.mark}>
        <Text style={styles.markText}>AP</Text>
      </View>
      <View style={styles.copy}>
        <Text style={styles.eyebrow}>WELCOME TO ADULTPULSE</Text>
        <Text style={styles.title}>Learning that moves with you.</Text>
        <Text style={styles.subtitle}>
          Build practical literacy skills with clear, accessible learning designed for adult learners.
        </Text>
      </View>
      <View style={styles.actions}>
        <Button label="Sign in" onPress={onContinue} />
        <Button label="Explore AdultPulse" variant="secondary" onPress={onContinue} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
    paddingHorizontal: 24,
    paddingTop: 72,
    paddingBottom: 36,
  },
  mark: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: palette.navy900,
    alignItems: 'center',
    justifyContent: 'center',
  },
  markText: {
    color: palette.cyan400,
    fontSize: typography.title,
    fontWeight: '800',
  },
  copy: {
    marginTop: 76,
  },
  eyebrow: {
    color: palette.navy700,
    fontSize: typography.caption,
    fontWeight: '800',
    letterSpacing: 1.2,
  },
  title: {
    color: palette.navy900,
    fontSize: 36,
    lineHeight: 42,
    fontWeight: '800',
    marginTop: spacing.sm,
  },
  subtitle: {
    color: palette.gray700,
    fontSize: typography.body,
    lineHeight: 24,
    marginTop: spacing.lg,
  },
  actions: {
    marginTop: 'auto',
    gap: spacing.md,
  },
});
