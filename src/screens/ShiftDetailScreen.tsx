// Screen 2 — Shift details. Serves F2 (R5, R6), F3 (R7), F4 (R9, R10), F5 (R11), F6 (R12), F7 (R13).
import React from 'react';
import { ScrollView, View } from 'react-native';
import { CATS, ALL_VOLUNTEERS } from '../data';
import { canSignUp, formatDate, formatTimeRange, isSignedUp, shiftStatus, qualificationLabel } from '../logic';
import type { Shift, Volunteer } from '../types';
import { AppText, Button, StatusBadge, colors, styles } from '../ui';

export function ShiftDetailScreen({
  shift, shifts, user, onSignUp, onRelease, onBack,
}: {
  shift: Shift; shifts: Shift[]; user: Volunteer;
  onSignUp: () => void; onRelease: () => void; onBack: () => void;
}) {
  const st = shiftStatus(shift);
  const mine = isSignedUp(shift, user.id);
  const check = canSignUp(shift, user, shifts);
  const cats = CATS.filter((c) => shift.catIds.includes(c.id));
  const names = shift.assigned.map((id) => ALL_VOLUNTEERS.find((v) => v.id === id)?.name ?? id);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      {/* UI-6 Back button → R20 */}
      <Button label="← Back" kind="secondary" onPress={onBack} style={{ alignSelf: 'flex-start', marginBottom: 12 }} testID="back" />

      {/* UI-7 Shift information → R2 */}
      <View style={styles.card}>
        <AppText size="xl" bold accessibilityRole="header">{shift.title}</AppText>
        <AppText bold>{`${formatDate(shift.date)} · ${formatTimeRange(shift)}`}</AppText>
        <View style={{ marginVertical: 6 }}><StatusBadge status={st} /></View>
        <AppText>{`Volunteers: ${names.length ? names.join(', ') : 'nobody yet'}`}</AppText>
        {shift.requires ? <AppText bold>{`Requires ${qualificationLabel(shift.requires)}`}</AppText> : null}
      </View>

      {/* UI-8 Sign up / Release → R5, R6, R10, R11; UI-9 reason text → R6, R7, R9 */}
      <View style={styles.card}>
        {mine ? (
          <Button label="Release shift" kind="danger" onPress={onRelease} testID="release" />
        ) : (
          <Button label="Sign up" onPress={onSignUp} disabled={!check.ok} testID="signup" />
        )}
        {!mine && !check.ok ? (
          <AppText bold color="#7A1510" style={{ marginTop: 8 }} testID="block-reason">{`⛔ ${check.message}`}</AppText>
        ) : null}
        {mine ? <AppText style={{ marginTop: 8 }}>You are signed up for this shift.</AppText> : null}
      </View>

      {/* UI-11 Vet trip box → R13 */}
      {shift.vet ? (
        <View style={[styles.card, { borderColor: colors.primary, borderWidth: 2 }]} testID="vet-box">
          <AppText size="l" bold accessibilityRole="header">Vet trip details</AppText>
          <AppText>{`Cat: ${shift.vet.catName}`}</AppText>
          <AppText>{`Carrier: ${shift.vet.carrier}`}</AppText>
          <AppText>{`Clinic: ${shift.vet.clinic}`}</AppText>
          <AppText>{`Address: ${shift.vet.address}`}</AppText>
          <AppText>{`Appointment: ${shift.vet.appointment}`}</AppText>
          {shift.vet.extra ? <AppText>{`Note: ${shift.vet.extra}`}</AppText> : null}
        </View>
      ) : null}

      {/* UI-10 Cat notes → R12 */}
      {cats.length ? (
        <View style={styles.card} testID="cat-notes">
          <AppText size="l" bold accessibilityRole="header">Cat notes</AppText>
          {cats.map((c) => (
            <AppText key={c.id} style={{ marginTop: 4 }}>{`🐱 ${c.name}: ${c.note}`}</AppText>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}
