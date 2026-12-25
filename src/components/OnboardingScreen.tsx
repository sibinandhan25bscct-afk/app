import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { palette, radius, spacing, typography } from '../theme/tokens';
import { Button } from './Button';

type AuthDestination = 'login' | 'register';

interface OnboardingScreenProps {
  onComplete: (destination?: AuthDestination) => void;
  onSkip: () => void;
}

const slides = [
  {
    symbol: 'AB',
    title: 'Learn at your own pace',
    description:
      'AdultPulse makes reading, writing and everyday learning easier to understand, whether you are starting again or building confidence.',
  },
  {
    symbol: '123',
    title: 'Build practical skills',
    description:
      'Practice reading improvement, writing development and basic mathematics through clear activities and simple guidance.',
  },
  {
    symbol: '✓',
    title: 'Stay on track',
    description:
      'Attendance tracking and learning progress monitoring help you and your trainer see achievements and choose the next step.',
  },
];

export function OnboardingScreen({ onComplete, onSkip }: OnboardingScreenProps) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slide = slides[slideIndex];
  const isLast = slideIndex === slides.length - 1;

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} bounces={false}>
        <Pressable
          accessibilityRole="button"
          onPress={onSkip}
          style={styles.skipButton}
        >
          <Text style={styles.skipText}>Skip onboarding</Text>
        </Pressable>

        <View style={styles.illustration} accessibilityLabel={`${slide.title} illustration`}>
          <View style={styles.orbit}>
            <View style={styles.book}>
              <Text style={styles.symbol}>{slide.symbol}</Text>
            </View>
          </View>
        </View>

        <View style={styles.pagination}>
          {slides.map((item, index) => (
            <View
              key={item.title}
              style={[styles.dot, index === slideIndex && styles.activeDot]}
            />
          ))}
        </View>

        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.description}>{slide.description}</Text>
      </ScrollView>

      <View style={styles.footer}>
        {!isLast ? (
          <View style={styles.navigationRow}>
            <Button
              label="Back"
              variant="secondary"
              onPress={() => setSlideIndex((index) => Math.max(0, index - 1))}
              disabled={slideIndex === 0}
              style={styles.backButton}
            />
            <Button
              label="Next"
              onPress={() => setSlideIndex((index) => index + 1)}
              style={styles.nextButton}
            />
          </View>
        ) : (
          <View style={styles.authActions}>
            <Button label="Get Started" onPress={() => onComplete()} />
            <View style={styles.authRow}>
              <Button
                label="Login"
                variant="secondary"
                onPress={() => onComplete('login')}
                style={styles.authButton}
              />
              <Button
                label="Register"
                variant="secondary"
                onPress={() => onComplete('register')}
                style={styles.authButton}
              />
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 18,
  },
  skipButton: {
    alignSelf: 'flex-end',
    minHeight: 44,
    justifyContent: 'center',
  },
  skipText: {
    color: palette.navy700,
    fontSize: typography.label,
    fontWeight: '700',
  },
  illustration: {
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbit: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: palette.cyan100,
    borderWidth: 2,
    borderColor: palette.cyan400,
    alignItems: 'center',
    justifyContent: 'center',
  },
  book: {
    width: 150,
    height: 150,
    borderRadius: radius.xl,
    backgroundColor: palette.navy800,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbol: {
    color: palette.cyan400,
    fontSize: 40,
    fontWeight: '800',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: palette.gray300,
  },
  activeDot: {
    width: 24,
    backgroundColor: palette.cyan500,
  },
  title: {
    color: palette.navy900,
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
    textAlign: 'center',
    marginTop: spacing.xl,
  },
  description: {
    color: palette.gray700,
    fontSize: typography.body,
    lineHeight: 24,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  footer: {
    paddingHorizontal: 24,
    paddingVertical: 20,
  },
  navigationRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  backButton: {
    flex: 1,
  },
  nextButton: {
    flex: 2,
  },
  authActions: {
    gap: spacing.md,
  },
  authRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  authButton: {
    flex: 1,
  },
});
