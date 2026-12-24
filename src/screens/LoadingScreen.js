import { useEffect, useRef } from 'react';
import { Animated, View, Text, Image } from 'react-native';

export default function LoadingScreen() {
  const progress = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(progress, { toValue: 1, duration: 2000, useNativeDriver: false }).start();
  }, []);
  return (
    <View style={{ flex: 1, backgroundColor: '#141826', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
      <Image source={require('../../assets/icon.png')} style={{ width: 160, height: 160, borderWidth: 4, borderColor: '#f0a032' }} />
      <View style={{ width: 220, height: 24, borderWidth: 4, borderColor: '#fff' }}>
        <Animated.View style={{ height: '100%', backgroundColor: '#f0a032', width: progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }} />
      </View>
      <Text style={{ color: '#fff', fontFamily: 'monospace', fontWeight: '900' }}>LOADING...</Text>
    </View>
  );
}
