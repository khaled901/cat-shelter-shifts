// Small shared UI building blocks. R14, R15, R16 are implemented here.
import React, { createContext, useContext } from 'react';
import { Pressable, StyleSheet, Text, View, type TextStyle, type ViewStyle } from 'react-native';
import type { Status } from './types';

export const colors = {
  bg: '#F6F4EF',
  card: '#FFFFFF',
  text: '#1A1A1A',
  muted: '#4A4A4A',
  primary: '#1F4E79',
  border: '#8A8A8A',
};

/** Text scale: 1 = normal, 1.3 = "Large text" (R16). */
export const ScaleContext = createContext(1);

/** UI-0 global: base sizes in px at normal scale. The smallest is 16 (R14); buttons are >= 48 px high (R15). */
export const SIZE = { s: 16, m: 18, l: 22, xl: 26 } as const;

export function AppText({
  size = 'm',
  bold,
  color = colors.text,
  style,
  children,
  ...rest
}: {
  size?: keyof typeof SIZE;
  bold?: boolean;
  color?: string;
  style?: TextStyle;
  children: React.ReactNode;
  testID?: string;
  accessibilityRole?: 'header' | 'text' | 'alert';
  accessibilityLiveRegion?: 'polite' | 'assertive' | 'none';
}) {
  const scale = useContext(ScaleContext);
  const fontSize = SIZE[size] * scale;
  return (
    <Text
      {...rest}
      style={[{ fontSize, lineHeight: fontSize * 1.3, color, fontWeight: bold ? '700' : '400' }, style]}
    >
      {children}
    </Text>
  );
}

/** Button with a touch target of at least 48 px (R15). */
export function Button({
  label,
  onPress,
  disabled,
  kind = 'primary',
  testID,
  style,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  kind?: 'primary' | 'secondary' | 'danger';
  testID?: string;
  style?: ViewStyle;
}) {
  const bg = kind === 'primary' ? colors.primary : kind === 'danger' ? '#8C1D18' : '#FFFFFF';
  const fg = kind === 'secondary' ? colors.primary : '#FFFFFF';
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        styles.button,
        { backgroundColor: disabled ? '#D9D9D9' : bg, borderColor: disabled ? '#767676' : colors.primary },
        style,
      ]}
    >
      <AppText bold color={disabled ? '#3A3A3A' : fg}>
        {label}
      </AppText>
    </Pressable>
  );
}

const STATUS_STYLE = {
  empty: { bg: '#FDE8E8', border: '#B3261E', fg: '#7A1510', icon: '✖' },
  open: { bg: '#FFF1CC', border: '#8A6100', fg: '#5C4000', icon: '◐' },
  full: { bg: '#E3F1E3', border: '#2E6B2E', fg: '#1E4A1E', icon: '✔' },
} as const;

/** Status badge: text label + symbol + count, never colour alone (UI-5, R2). */
export function StatusBadge({ status }: { status: Status }) {
  const st = STATUS_STYLE[status.kind];
  return (
    <View style={[styles.badge, { backgroundColor: st.bg, borderColor: st.border }]} testID="status-badge">
      <AppText size="s" bold color={st.fg}>
        {`${st.icon} ${status.label} (${status.filled}/${status.capacity})`}
      </AppText>
    </View>
  );
}

export const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 10,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 14,
    marginBottom: 12,
  },
});
