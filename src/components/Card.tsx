import { ReactNode } from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { palette, radius, spacing } from '../theme/tokens';

interface CardProps extends ViewProps {
  children: ReactNode;
}

export function Card({ children, style, ...viewProps }: CardProps) {
  return (
    <View {...viewProps} style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    backgroundColor: palette.white,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: palette.gray200,
    shadowColor: palette.navy900,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 2,
  },
});
