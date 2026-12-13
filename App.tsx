// Cat Shelter Shifts — prototype. Hard-coded data, local state, no backend.
// Navigation is plain React state (3 screens), on purpose: no router dependency.
import React, { useEffect, useState } from 'react';
import { BackHandler, Platform, SafeAreaView, StatusBar, View } from 'react-native';
import { DEMO_USERS, INITIAL_SHIFTS } from './src/data';
import { formatDate, formatTimeRange, release, signUp, type Filter } from './src/logic';
import type { Shift } from './src/types';
import { AppText, Button, ScaleContext, colors, styles } from './src/ui';
import { MyShiftsScreen } from './src/screens/MyShiftsScreen';
import { ShiftDetailScreen } from './src/screens/ShiftDetailScreen';
import { ShiftsScreen } from './src/screens/ShiftsScreen';

type Tab = 'shifts' | 'mine';

export default function App() {
  const [shifts, setShifts] = useState<Shift[]>(INITIAL_SHIFTS);
  const [userId, setUserId] = useState('v3'); // start as P3, the retired volunteer
  const [tab, setTab] = useState<Tab>('shifts');
  const [detailId, setDetailId] = useState<string | null>(null);
  const [large, setLarge] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [filter, setFilter] = useState<Filter>('all'); // R22: kept while navigating

  const user = DEMO_USERS.find((u) => u.id === userId)!;
  const detail = shifts.find((s) => s.id === detailId) ?? null;

  const goBack = () => { setDetailId(null); setNotice(''); };
  const openTab = (t: Tab) => { setTab(t); setDetailId(null); setNotice(''); };

  // Android hardware back button closes the details screen (R20)
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (detailId) { goBack(); return true; }
      return false;
    });
    return () => sub.remove();
  }, [detailId]);

  const doSignUp = () => {
    if (!detail) return;
    setShifts(signUp(shifts, detail.id, user));
    setNotice(`✔ You are signed up: ${detail.title}, ${formatDate(detail.date)} ${formatTimeRange(detail)}.`);
  };
  const doRelease = () => {
    if (!detail) return;
    setShifts(release(shifts, detail.id, user.id));
    setNotice(`✔ You released: ${detail.title}, ${formatDate(detail.date)} ${formatTimeRange(detail)}. It is open again.`);
  };

  return (
    <ScaleContext.Provider value={large ? 1.3 : 1}>
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0 }}>
        {/* Header: UI-1 demo user selector → R21, UI-2 text size → R16 */}
        <View style={{ backgroundColor: colors.primary, padding: 12 }}>
          <AppText size="l" bold color="#FFFFFF" accessibilityRole="header">🐾 Cat Shelter Shifts</AppText>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
            <Button testID="user-picker" kind="secondary" style={{ flex: 2 }} label={`${user.name} (${user.role}) ▾`} onPress={() => setPickerOpen(!pickerOpen)} />
            <Button testID="text-size" kind="secondary" style={{ flex: 1 }} label={large ? 'Text: Large' : 'Text: Normal'} onPress={() => setLarge(!large)} />
          </View>
          {pickerOpen ? (
            <View style={{ marginTop: 8, gap: 6 }}>
              <AppText size="s" color="#FFFFFF">Demo user (prototype only, no login):</AppText>
              {DEMO_USERS.map((u) => (
                <Button key={u.id} testID={`user-${u.id}`} kind={u.id === userId ? 'primary' : 'secondary'}
                  style={u.id === userId ? { borderColor: '#FFFFFF' } : undefined}
                  label={`${u.personaId} ${u.name} – ${u.role}`}
                  onPress={() => { setUserId(u.id); setPickerOpen(false); setDetailId(null); setNotice(''); }} />
              ))}
            </View>
          ) : null}
        </View>

        {/* UI-12 Confirmation message → R5, R11 */}
        {notice ? (
          <View style={[styles.card, { margin: 12, marginBottom: 0, backgroundColor: '#E3F1E3', borderColor: '#2E6B2E', borderWidth: 2 }]} testID="notice">
            <AppText bold accessibilityLiveRegion="polite" accessibilityRole="alert">{notice}</AppText>
          </View>
        ) : null}

        <View style={{ flex: 1 }}>
          {detail ? (
            <ShiftDetailScreen shift={detail} shifts={shifts} user={user} onSignUp={doSignUp} onRelease={doRelease} onBack={goBack} />
          ) : tab === 'shifts' ? (
            <ShiftsScreen shifts={shifts} user={user} filter={filter} setFilter={setFilter} onOpen={(id) => { setDetailId(id); setNotice(''); }} />
          ) : (
            <MyShiftsScreen shifts={shifts} user={user} onOpen={(id) => { setDetailId(id); setNotice(''); }} />
          )}
        </View>

        {/* UI-6 Tab bar → R19 */}
        <View style={{ flexDirection: 'row', gap: 8, padding: 8, backgroundColor: '#FFFFFF', borderTopWidth: 1, borderColor: colors.border }}>
          <Button testID="tab-shifts" label="Shifts" kind={!detail && tab === 'shifts' ? 'primary' : 'secondary'} style={{ flex: 1 }} onPress={() => openTab('shifts')} />
          <Button testID="tab-mine" label="My shifts" kind={!detail && tab === 'mine' ? 'primary' : 'secondary'} style={{ flex: 1 }} onPress={() => openTab('mine')} />
        </View>
      </SafeAreaView>
    </ScaleContext.Provider>
  );
}
