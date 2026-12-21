import { TextInput, TextInputProps } from 'react-native';
import { useTheme } from '../hooks/useTheme';

export function Field(props: TextInputProps) {
  const { s, C } = useTheme();
  return <TextInput placeholderTextColor={C.mute} {...props} style={[s.input, props.style]} />;
}
