// Entry screen: loads fonts and switches tabs.
import { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, ScrollView, Text, useColorScheme, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFonts, Barlow_400Regular, Barlow_600SemiBold } from '@expo-google-fonts/barlow';
import { BarlowCondensed_700Bold } from '@expo-google-fonts/barlow-condensed';
import { Theme } from './hooks/useTheme';
import { Home } from './screens/HomeScreen';
import { Log } from './screens/LogScreen';
import { Progress } from './screens/ProgressScreen';
import { Profile } from './screens/ProfileScreen';
import { THEMES } from './constants/theme';

const TABS = { Home, Log, Progress, Profile };

export default function App() {
  const [tab, setTab] = useState('Home');
  const mode = useColorScheme() === 'dark' ? 'dark' : 'light';
  const [loaded, error] = useFonts({ Barlow_400Regular, Barlow_600SemiBold, BarlowCondensed_700Bold });
  const fade = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    fade.setValue(0);
    Animated.timing(fade, { toValue: 1, duration: 220, useNativeDriver: true }).start();
  }, [tab]);

  if (!loaded && !error) return null;
  const C = THEMES[mode], Screen = TABS[tab];
  const slide = fade.interpolate({ inputRange: [0, 1], outputRange: [12, 0] });

  return (
    <Theme.Provider value={mode}>
      <SafeAreaProvider>
        <SafeAreaView style={{ flex: 1, backgroundColor: C.bg }}>
          <StatusBar style={mode === 'dark' ? 'light' : 'dark'} />
          <Animated.View style={{ flex: 1, opacity: fade, transform: [{ translateY: slide }] }}>
            <ScrollView key={tab} contentContainerStyle={{ padding: 16 }} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
              <Screen start={() => setTab('Log')} />
            </ScrollView>
          </Animated.View>
          <View style={{ flexDirection: 'row', backgroundColor: C.card }}>
            {Object.keys(TABS).map((t) => (
              <Pressable key={t} accessibilityRole="tab" onPress={() => setTab(t)} style={{ flex: 1, padding: 16, alignItems: 'center' }}>
                <Text style={{ color: t === tab ? C.ink : C.mute, fontFamily: t === tab ? 'Barlow_600SemiBold' : 'Barlow_400Regular' }}>{t}</Text>
              </Pressable>
            ))}
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </Theme.Provider>
  );
}
