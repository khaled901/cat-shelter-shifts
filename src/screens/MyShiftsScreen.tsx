// Screen 3 — My shifts. Serves F9 (R17, R18), F10 (R20).
import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { PROTOTYPE_NOW } from '../data';
import { formatDate, formatTimeRange, myShifts, nextShift } from '../logic';
import type { Shift, Volunteer } from '../types';
import { AppText, colors, styles } from '../ui';

export function MyShiftsScreen({ shifts, user, onOpen }: { shifts: Shift[]; user: Volunteer; onOpen: (id: string) => void }) {
  const mine = myShifts(shifts, user.id);
  const next = nextShift(shifts, user.id, PROTOTYPE_NOW);
  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      <AppText size="xl" bold accessibilityRole="header" style={{ marginBottom: 8 }}>{`My shifts (${user.name})`}</AppText>

      {/* UI-14 Next-shift banner → R18 */}
      {next ? (
        <View style={[styles.card, { backgroundColor: '#E8F0F8', borderColor: colors.primary, borderWidth: 2 }]} testID="next-banner">
          <AppText bold>Next shift</AppText>
          <AppText size="l" bold>{`${formatDate(next.date)} · ${formatTimeRange(next)}`}</AppText>
          <AppText>{next.title}</AppText>
        </View>
      ) : null}

      {/* UI-13 Own shifts list → R17 */}
      {mine.map((s) => (
        <Pressable key={s.id} testID={`mine-${s.id}`} accessibilityRole="button"
          accessibilityLabel={`${s.title}, ${formatDate(s.date)} ${formatTimeRange(s)}`}
          onPress={() => onOpen(s.id)} style={[styles.card, { minHeight: 48 }]}>
          <AppText bold>{`${formatDate(s.date)} · ${formatTimeRange(s)}`}</AppText>
          <AppText>{s.title}</AppText>
          <AppText size="s" bold color={colors.primary}>Tap for details or to release</AppText>
        </Pressable>
      ))}
      {mine.length === 0 ? <AppText testID="no-shifts">You have no shifts. Open “Shifts” to sign up.</AppText> : null}
    </ScrollView>
  );
}
