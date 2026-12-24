import { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Ctx = createContext(null);
export const useSettings = () => useContext(Ctx);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({ sound: true, music: true, vibration: true });
  useEffect(() => {
    AsyncStorage.getItem('settings').then((v) => v && setSettings((d) => ({ ...d, ...JSON.parse(v) }))).catch(() => {});
  }, []);
  const toggle = (key) => setSettings((old) => {
    const next = { ...old, [key]: !old[key] };
    AsyncStorage.setItem('settings', JSON.stringify(next)).catch(() => {});
    return next;
  });
  return <Ctx.Provider value={{ settings, toggle }}>{children}</Ctx.Provider>;
}
