import { Pressable, Text } from 'react-native';

export const FONT = 'PressStart2P_400Regular';
export const C = { bg: '#141826', panel: '#303442', line: '#0c0b10', text: '#fff', dim: '#aab', blue: '#3a8ed6', orange: '#f0a032', gray: '#545864' };

// Square button with a thick bottom edge that sinks when pressed
export function PixelButton({ title, onPress, color = C.blue, small, style }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [{
      backgroundColor: color, borderWidth: 4, borderColor: C.line,
      borderBottomWidth: pressed ? 4 : 10, marginTop: pressed ? 6 : 0,
      padding: small ? 8 : 16, alignItems: 'center',
    }, style]}>
      <Text style={{ fontFamily: FONT, color: C.text, fontSize: small ? 8 : 14 }}>{title}</Text>
    </Pressable>
  );
}
