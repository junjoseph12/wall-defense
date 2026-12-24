import { View, Text, Image } from 'react-native';
import { FONT } from './ui';

const label_ = { fontFamily: FONT, fontSize: 10 };

// Bright line from the gun to the hit, plus a spark where it lands
export function Trail({ x1, y1, x2, y2, life }) {
  const len = Math.hypot(x2 - x1, y2 - y1);
  const angle = Math.atan2(y1 - y2, x2 - x1);
  return (
    <>
      <View style={{ position: 'absolute', width: len, height: 3, left: (x1 + x2 - len) / 2, bottom: (y1 + y2) / 2 - 1, backgroundColor: '#ffe27a', opacity: Math.min(1, life * 10), transform: [{ rotate: `${angle}rad` }] }} />
      <View style={{ position: 'absolute', left: x2 - 5, bottom: y2 - 5, width: 10, height: 10, backgroundColor: '#fff', borderWidth: 3, borderColor: '#f0a032', transform: [{ rotate: '45deg' }] }} />
    </>
  );
}

// Square particles bursting outward with a rising label
export function Burst({ x, y, age, label }) {
  const fade = 1 - age / 0.8;
  return (
    <>
      {Array.from({ length: 10 }, (_, i) => (
        <View key={i} style={{ position: 'absolute', width: 6, height: 6, backgroundColor: i % 2 ? '#ffe27a' : '#fff', opacity: fade, left: x + Math.cos(i * 0.63) * age * 70, bottom: y + Math.sin(i * 0.63) * age * 70 }} />
      ))}
      <Text style={[label_, { position: 'absolute', left: x - 40, bottom: y + 20 + age * 50, opacity: fade, color: '#ffe27a' }]}>{label}</Text>
    </>
  );
}

// Shows one frame of a horizontal sprite sheet
export function Sprite({ source, frame, frames, w, h, style }) {
  return (
    <View style={[{ position: 'absolute', width: w, height: h, overflow: 'hidden' }, style]}>
      <Image source={source} fadeDuration={0} style={{ width: w * frames, height: h, transform: [{ translateX: -frame * w }] }} />
    </View>
  );
}

