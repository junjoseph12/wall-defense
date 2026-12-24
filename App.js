import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useFonts, PressStart2P_400Regular } from '@expo-google-fonts/press-start-2p';
import MenuScreen from './src/screens/MenuScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import GameScreen from './src/screens/GameScreen';
import AboutScreen from './src/screens/AboutScreen';
import LoadingScreen from './src/screens/LoadingScreen';
import { useEffect, useState } from 'react';
import { SettingsProvider } from './src/context/settings';

const Stack = createNativeStackNavigator();

export default function App() {
  const [loaded] = useFonts({ PressStart2P_400Regular });
  const [waited, setWaited] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setWaited(true), 2200);
    return () => clearTimeout(t);
  }, []);
  if (!loaded || !waited) return <LoadingScreen />;
  return (
    <SettingsProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
          <Stack.Screen name="Menu" component={MenuScreen} />
          <Stack.Screen name="Settings" component={SettingsScreen} />
          <Stack.Screen name="About" component={AboutScreen} />
          <Stack.Screen name="Game" component={GameScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SettingsProvider>
  );
}
