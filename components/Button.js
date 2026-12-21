// The main action button.
import { Pressable, Text } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export function Button({ title, onPress }) {
  const { s } = useTheme();
  return (
    <Pressable accessibilityRole="button" style={({ pressed }) => [s.btn, pressed && { transform: [{ scale: 0.96 }] }]} onPress={onPress}>
      <Text style={s.btnText}>{title}</Text>
    </Pressable>
  );
}
