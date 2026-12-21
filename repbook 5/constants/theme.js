// Colors and shared styles.
import { StyleSheet } from 'react-native';

export const THEMES = {
  light: { bg: '#e9edf2', card: '#fff', ink: '#14233b', mute: '#586781', line: '#cbd3df' },
  dark: { bg: '#121d30', card: '#1b2941', ink: '#eaf0fa', mute: '#9dacc6', line: '#33445f' },
};

const make = (C) => StyleSheet.create({
  card: { backgroundColor: C.card, borderRadius: 10, borderLeftWidth: 8, padding: 14, marginBottom: 8, gap: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'center', marginBottom: 8 },
  hero: { borderRadius: 16, padding: 22, marginBottom: 12 },
  heroSmall: { fontFamily: 'Barlow_400Regular', color: '#fff', fontSize: 16 },
  heroBig: { color: '#fff', fontSize: 40, fontFamily: 'BarlowCondensed_700Bold' },
  head: { color: C.ink, fontSize: 22, fontFamily: 'BarlowCondensed_700Bold', marginVertical: 10 },
  title: { color: C.ink, fontSize: 17, fontFamily: 'Barlow_600SemiBold' },
  big: { color: C.ink, fontSize: 28, fontFamily: 'BarlowCondensed_700Bold' },
  mute: { fontFamily: 'Barlow_400Regular', color: C.mute, fontSize: 15, lineHeight: 22 },
  btn: { backgroundColor: C.ink, borderRadius: 10, padding: 14, alignItems: 'center', marginVertical: 8 },
  btnText: { color: C.bg, fontFamily: 'Barlow_600SemiBold' },
  chip: { borderWidth: 3, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, backgroundColor: C.card },
  chipText: { color: C.ink, fontFamily: 'Barlow_600SemiBold' },
  input: { fontFamily: 'Barlow_400Regular', backgroundColor: C.card, borderColor: C.line, borderWidth: 1, borderRadius: 8, padding: 12, marginBottom: 8, color: C.ink },
  avatar: { width: 88, height: 88, borderRadius: 44, borderWidth: 10, borderColor: '#2468c9', alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
});
export const STYLES = { light: make(THEMES.light), dark: make(THEMES.dark) };
