import { Text, View } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export function Stat({ n, label }: { n: number | string; label: string }) {
  const { s } = useTheme();
  return <View style={{ flex: 1 }}><Text style={s.big}>{n}</Text><Text style={s.mute}>{label}</Text></View>;
}
