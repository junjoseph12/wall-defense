import { Text, View } from 'react-native';
import { useSettings } from '../context/settings';
import { PixelButton, C, FONT } from '../components/ui';

export default function SettingsScreen({ navigation }) {
  const { settings, toggle } = useSettings();
  const option = (key, label) => (
    <PixelButton title={`${label}: ${settings[key] ? 'ON' : 'OFF'}`} color={settings[key] ? C.blue : C.gray} onPress={() => toggle(key)} />
  );
  return (
    <View style={{ flex: 1, backgroundColor: C.bg, justifyContent: 'center', padding: 32, gap: 16 }}>
      <Text style={{ fontFamily: FONT, fontSize: 20, color: C.text, textAlign: 'center', marginBottom: 24 }}>SETTINGS</Text>
      {option('sound', 'SOUND')}
      {option('music', 'MUSIC')}
      {option('vibration', 'VIBRATE')}
      <PixelButton title="BACK" color={C.orange} onPress={() => navigation.goBack()} />
    </View>
  );
}
