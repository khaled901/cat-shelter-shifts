// Screen 1 — Shifts overview. Serves F1 (R1-R4), F3 (R8), F10 (R20, R22).
import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { filterShifts, formatDate, formatTimeRange, coverageSummary, shiftStatus, sortShifts, isSignedUp, lacksQualification, qualificationLabel, type Filter } from '../logic';
import type { Shift, Volunteer } from '../types';
import { AppText, Button, StatusBadge, colors, styles } from '../ui';

// The filter state lives in App so that it survives opening a shift and going back (R22).
export function ShiftsScreen({ shifts, user, filter, setFilter, onOpen }: { shifts: Shift[]; user: Volunteer; filter: Filter; setFilter: (f: Filter) => void; onOpen: (id: string) => void }) {
  const sum = coverageSummary(shifts);
  const list = filterShifts(sortShifts(shifts), filter);

  return (
    <ScrollView contentContainerStyle={{ padding: 16 }}>
      {/* UI-3 Coverage summary → R3 */}
      <View style={[styles.card, { borderColor: '#B3261E', borderWidth: 2 }]} testID="coverage-summary">
        <AppText size="l" bold accessibilityRole="header">
          Week 14–20 Dec 2026
        </AppText>
        <AppText bold>{`${sum.empty} shifts EMPTY · ${sum.open} need more people`}</AppText>
        <AppText size="s" color={colors.muted}>{`${sum.total} shifts in total, ${sum.full} full`}</AppText>
      </View>

      {/* UI-4 Filter → R4, R22 */}
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 12 }}>
        <Button label="All shifts" kind={filter === 'all' ? 'primary' : 'secondary'} onPress={() => setFilter('all')} style={{ flex: 1 }} testID="filter-all" />
        <Button label="Needs people" kind={filter === 'needs' ? 'primary' : 'secondary'} onPress={() => setFilter('needs')} style={{ flex: 1 }} testID="filter-needs" />
      </View>

      {/* UI-5 Shift cards → R1, R2, R20 */}
      {list.map((s) => {
        const st = shiftStatus(s);
        const mine = isSignedUp(s, user.id);
        const lacks = lacksQualification(s, user);
        return (
          <Pressable
            key={s.id}
            testID={`shift-${s.id}`}
            accessibilityRole="button"
            accessibilityLabel={`${s.title}, ${formatDate(s.date)} ${formatTimeRange(s)}, ${st.label}`}
            onPress={() => onOpen(s.id)}
            style={[styles.card, { minHeight: 48 }]}
          >
            <AppText bold>{`${formatDate(s.date)} · ${formatTimeRange(s)}`}</AppText>
            <AppText>{s.title}</AppText>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 6, alignItems: 'center' }}>
              <StatusBadge status={st} />
              {mine ? <AppText size="s" bold color={colors.primary}>★ YOUR SHIFT</AppText> : null}
            </View>
            {/* UI-15 Qualification label on the card → R8 (added after the walkthroughs, see report 8.4) */}
            {lacks && s.requires ? (
              <AppText size="s" bold color="#7A1510" style={{ marginTop: 4 }} testID={`lacks-${s.id}`}>
                {`⛔ Not available: requires ${qualificationLabel(s.requires)}`}
              </AppText>
            ) : null}
          </Pressable>
        );
      })}
      {list.length === 0 ? <AppText>No shifts match this filter.</AppText> : null}
    </ScrollView>
  );
}
