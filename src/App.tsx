import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useState } from 'react';
import * as NativeSplashScreen from 'expo-splash-screen';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { AdultPulseSplash } from './components/AdultPulseSplash';
import { AuthScreen } from './components/AuthScreen';
import { Button } from './components/Button';
import { Card } from './components/Card';
import { InputField } from './components/InputField';
import { OnboardingScreen } from './components/OnboardingScreen';
import { palette, radius, spacing, typography } from './theme/tokens';

void NativeSplashScreen.preventAutoHideAsync().catch(() => undefined);
NativeSplashScreen.setOptions({ duration: 500, fade: true });

const courses = [
  { title: 'Leading Adult Learning', category: 'Leadership', progress: '68%' },
  { title: 'Inclusive Classroom Skills', category: 'Training', progress: '42%' },
];

export function AdultPulseDashboard() {
  const [search, setSearch] = useState('');
  const { width } = useWindowDimensions();
  const isWide = width >= 640;
  const horizontalPadding = isWide ? 40 : 20;

  return (
    <View style={styles.screen}>
      <StatusBar style="light" />
      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingHorizontal: horizontalPadding }]}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>AdultPulse</Text>
            <Text style={styles.headerLabel}>Learning workspace</Text>
          </View>
          <View style={styles.avatar} accessibilityLabel="Profile for Maya">
            <Text style={styles.avatarText}>MP</Text>
          </View>
        </View>

        <View style={styles.hero}>
          <Text style={styles.eyebrow}>WELCOME BACK</Text>
          <Text style={styles.title}>Keep growing, Maya</Text>
          <Text style={styles.subtitle}>
            Your next learning milestone is within reach.
          </Text>
        </View>

        <InputField
          label="Find a course"
          value={search}
          onChangeText={setSearch}
          placeholder="Search topics or skills"
          returnKeyType="search"
        />

        <Card style={styles.progressCard}>
          <View style={styles.progressHeading}>
            <View>
              <Text style={styles.cardEyebrow}>THIS WEEK</Text>
              <Text style={styles.cardTitle}>Learning progress</Text>
            </View>
            <Text style={styles.progressPercent}>72%</Text>
          </View>
          <View style={styles.progressTrack} accessibilityRole="progressbar">
            <View style={styles.progressFill} />
          </View>
          <Text style={styles.progressMeta}>3 of 4 activities completed</Text>
        </Card>

        <View style={styles.sectionHeading}>
          <Text style={styles.sectionTitle}>Continue learning</Text>
          <Text style={styles.linkText}>View all</Text>
        </View>

        <View style={[styles.courseGrid, isWide && styles.courseGridWide]}>
          {courses.map((course) => (
            <Card key={course.title} style={styles.courseCard}>
              <View style={styles.courseBadge}>
                <Text style={styles.courseBadgeText}>{course.category}</Text>
              </View>
              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.courseProgress}>{course.progress} complete</Text>
              <View style={styles.courseTrack}>
                <View
                  style={[
                    styles.courseFill,
                    { width: course.progress },
                  ]}
                />
              </View>
              <Button
                label="Continue"
                variant="secondary"
                style={styles.courseButton}
              />
            </Card>
          ))}
        </View>

        <Button label="Explore learning catalog" style={styles.catalogButton} />
      </ScrollView>
    </View>
  );
}

type LaunchPhase = 'splash' | 'onboarding' | 'auth' | 'dashboard';
type AuthMode = 'login' | 'register';
const ONBOARDING_COMPLETE_KEY = 'adultpulse:onboardingComplete';

export default function App() {
  const [phase, setPhase] = useState<LaunchPhase>('splash');
  const [authMode, setAuthMode] = useState<AuthMode>('login');

  const choosePostSplashDestination = useCallback(async () => {
    try {
      const onboardingComplete = await AsyncStorage.getItem(ONBOARDING_COMPLETE_KEY);
      setPhase(onboardingComplete === 'true' ? 'auth' : 'onboarding');
    } catch {
      setPhase('onboarding');
    } finally {
      await NativeSplashScreen.hideAsync().catch(() => undefined);
    }
  }, []);

  useEffect(() => {
    const fallback = setTimeout(() => {
      if (phase === 'splash') void choosePostSplashDestination();
    }, 5000);

    return () => clearTimeout(fallback);
  }, [choosePostSplashDestination, phase]);

  const finishSplash = useCallback(() => {
    void choosePostSplashDestination();
  }, [choosePostSplashDestination]);

  const completeOnboarding = useCallback(async (destination?: 'login' | 'register') => {
    await AsyncStorage.setItem(ONBOARDING_COMPLETE_KEY, 'true').catch(() => undefined);
    setAuthMode(destination ?? 'login');
    setPhase('auth');
  }, []);

  if (phase === 'splash') {
    return (
      <View style={styles.launchScreen}>
        <StatusBar style="light" />
        <AdultPulseSplash onFinish={finishSplash} />
      </View>
    );
  }

  if (phase === 'onboarding') {
    return (
      <View style={styles.launchScreen}>
        <StatusBar style="dark" />
        <OnboardingScreen
          onComplete={(destination) => void completeOnboarding(destination)}
          onSkip={() => void completeOnboarding()}
        />
      </View>
    );
  }

  if (phase === 'auth') {
    return (
      <View style={styles.launchScreen}>
        <StatusBar style="dark" />
        <AuthScreen
          key={authMode}
          mode={authMode}
          onSwitchMode={() => setAuthMode((mode) => mode === 'login' ? 'register' : 'login')}
          onBack={() => setPhase('onboarding')}
          onContinue={() => setPhase('dashboard')}
        />
      </View>
    );
  }

  return <AdultPulseDashboard />;
}

const styles = StyleSheet.create({
  launchScreen: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: palette.navy900,
  },
  scrollContent: {
    paddingTop: 52,
    paddingBottom: 40,
    gap: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    color: palette.white,
    fontSize: typography.title,
    fontWeight: '800',
  },
  headerLabel: {
    color: palette.cyan400,
    fontSize: typography.caption,
    marginTop: 2,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    backgroundColor: palette.cyan500,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    color: palette.navy900,
    fontWeight: '800',
  },
  hero: {
    gap: spacing.sm,
  },
  eyebrow: {
    color: palette.cyan400,
    fontSize: typography.caption,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  title: {
    color: palette.white,
    fontSize: typography.display,
    fontWeight: '800',
  },
  subtitle: {
    color: palette.gray300,
    fontSize: typography.body,
    lineHeight: 24,
  },
  progressCard: {
    gap: spacing.lg,
  },
  progressHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardEyebrow: {
    color: palette.gray500,
    fontSize: typography.caption,
    fontWeight: '700',
  },
  cardTitle: {
    color: palette.gray900,
    fontSize: typography.heading,
    fontWeight: '800',
    marginTop: spacing.xs,
  },
  progressPercent: {
    color: palette.navy800,
    fontSize: typography.heading,
    fontWeight: '800',
  },
  progressTrack: {
    height: 10,
    borderRadius: radius.pill,
    backgroundColor: palette.gray200,
    overflow: 'hidden',
  },
  progressFill: {
    width: '72%',
    height: '100%',
    backgroundColor: palette.cyan500,
  },
  progressMeta: {
    color: palette.gray700,
    fontSize: typography.label,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: palette.white,
    fontSize: typography.heading,
    fontWeight: '800',
  },
  linkText: {
    color: palette.cyan400,
    fontSize: typography.label,
    fontWeight: '700',
  },
  courseGrid: {
    gap: spacing.lg,
  },
  courseGridWide: {
    flexDirection: 'row',
  },
  courseCard: {
    flex: 1,
    gap: spacing.md,
  },
  courseBadge: {
    alignSelf: 'flex-start',
    backgroundColor: palette.cyan100,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  courseBadgeText: {
    color: palette.navy700,
    fontSize: typography.caption,
    fontWeight: '700',
  },
  courseTitle: {
    color: palette.gray900,
    fontSize: typography.title,
    fontWeight: '800',
  },
  courseProgress: {
    color: palette.gray700,
    fontSize: typography.label,
  },
  courseTrack: {
    height: 6,
    borderRadius: radius.pill,
    backgroundColor: palette.gray200,
  },
  courseFill: {
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: palette.cyan500,
  },
  courseButton: {
    marginTop: spacing.sm,
  },
  catalogButton: {
    alignSelf: 'stretch',
  },
});
