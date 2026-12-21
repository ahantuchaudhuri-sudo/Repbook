// A card with a colored edge.
import { Pressable } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export function Card({ color, children, onPress }) {
  const { s, C } = useTheme();
  return <Pressable onPress={onPress} style={[s.card, { borderLeftColor: color || C.line }]}>{children}</Pressable>;
}
