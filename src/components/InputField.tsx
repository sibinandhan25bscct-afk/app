import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { palette, radius, spacing, typography } from '../theme/tokens';

interface InputFieldProps extends TextInputProps {
  label: string;
  helperText?: string;
  errorText?: string;
}

export function InputField({
  label,
  helperText,
  errorText,
  style,
  ...textInputProps
}: InputFieldProps) {
  const hasError = Boolean(errorText);

  return (
    <View style={styles.container}>
      <Text nativeID={`${textInputProps.accessibilityLabel ?? label}-label`} style={styles.label}>
        {label}
      </Text>
      <TextInput
        {...textInputProps}
        accessibilityLabel={textInputProps.accessibilityLabel ?? label}
        accessibilityHint={errorText ?? helperText}
        style={[
          styles.input,
          hasError && styles.inputError,
          style,
        ]}
        placeholderTextColor={palette.gray500}
      />
      {(errorText || helperText) && (
        <Text style={[styles.supportingText, hasError && styles.errorText]}>
          {errorText ?? helperText}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  label: {
    color: palette.gray900,
    fontSize: typography.label,
    fontWeight: '700',
  },
  input: {
    minHeight: 50,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: palette.gray300,
    backgroundColor: palette.white,
    color: palette.gray900,
    fontSize: typography.body,
    paddingHorizontal: spacing.lg,
  },
  inputError: {
    borderColor: palette.danger,
  },
  supportingText: {
    color: palette.gray700,
    fontSize: typography.caption,
  },
  errorText: {
    color: palette.danger,
  },
});
