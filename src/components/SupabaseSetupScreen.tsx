import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from './Button';
import { palette, radius, spacing, typography } from '../theme/tokens';

interface SupabaseSetupScreenProps {
  onBack: () => void;
  onConfigured?: () => void;
}

const openSupabase = () => {
  void Linking.openURL('https://supabase.com/dashboard/sign-up');
};

const openProjectSetup = () => {
  void Linking.openURL('https://supabase.com/dashboard/projects');
};

export function SupabaseSetupScreen({ onBack, onConfigured }: SupabaseSetupScreenProps) {
  return (
    <View style={styles.screen}>
      <Pressable accessibilityRole="button" onPress={onBack} style={styles.backLink}>
        <Text style={styles.backText}>← Back</Text>
      </Pressable>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Connect Supabase</Text>
        <Text style={styles.subtitle}>
          Supabase account and project creation must be completed securely in your browser.
          AdultPulse cannot create or access your account automatically.
        </Text>

        <View style={styles.stepCard}>
          <Text style={styles.stepNumber}>1</Text>
          <Text style={styles.stepTitle}>Create a Supabase account</Text>
          <Text style={styles.stepDescription}>
            Open Supabase, sign up or login, then verify your email.
          </Text>
          <Button label="Open Supabase" onPress={openSupabase} style={styles.actionButton} />
        </View>

        <View style={styles.stepCard}>
          <Text style={styles.stepNumber}>2</Text>
          <Text style={styles.stepTitle}>Create an AdultPulse project</Text>
          <Text style={styles.stepDescription}>
            Create a project in the Supabase dashboard. Save the database password.
          </Text>
          <Button label="Open Projects" variant="secondary" onPress={openProjectSetup} style={styles.actionButton} />
        </View>

        <View style={styles.stepCard}>
          <Text style={styles.stepNumber}>3</Text>
          <Text style={styles.stepTitle}>Connect this app</Text>
          <Text style={styles.stepDescription}>
            In Project Settings → API, copy the Project URL and publishable/anon key into an
            environment file named .env.local:
          </Text>
          <View style={styles.codeBlock}>
            <Text style={styles.code}>
              EXPO_PUBLIC_SUPABASE_URL=https://your-project.supabase.co{'\n'}
              EXPO_PUBLIC_SUPABASE_ANON_KEY=your-publishable-or-anon-key
            </Text>
          </View>
          <Text style={styles.note}>
            Run the supplied SQL migration in the SQL Editor, restart Expo, and then return here.
          </Text>
        </View>

        {onConfigured ? (
          <Button label="I added the credentials" onPress={onConfigured} />
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: palette.background,
  },
  backLink: {
    minHeight: 44,
    justifyContent: 'center',
    marginHorizontal: 24,
    marginTop: 28,
  },
  backText: {
    color: palette.navy700,
    fontSize: typography.label,
    fontWeight: '700',
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 36,
    gap: spacing.lg,
  },
  title: {
    color: palette.navy900,
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    color: palette.gray700,
    fontSize: typography.body,
    lineHeight: 24,
  },
  stepCard: {
    backgroundColor: palette.white,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: palette.gray200,
    padding: spacing.xl,
  },
  stepNumber: {
    color: palette.cyan500,
    fontSize: 30,
    fontWeight: '800',
  },
  stepTitle: {
    color: palette.navy900,
    fontSize: typography.title,
    fontWeight: '800',
    marginTop: spacing.xs,
  },
  stepDescription: {
    color: palette.gray700,
    fontSize: typography.label,
    lineHeight: 21,
    marginTop: spacing.sm,
  },
  actionButton: {
    marginTop: spacing.lg,
  },
  codeBlock: {
    backgroundColor: palette.navy900,
    borderRadius: radius.md,
    padding: spacing.lg,
    marginTop: spacing.lg,
  },
  code: {
    color: palette.cyan400,
    fontSize: 12,
    lineHeight: 19,
  },
  note: {
    color: palette.gray700,
    fontSize: typography.caption,
    lineHeight: 18,
    marginTop: spacing.md,
  },
});
