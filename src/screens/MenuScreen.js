import { useCallback, useEffect, useState } from 'react';
import { ImageBackground, Text, View, Image } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { PixelButton, C, FONT } from '../components/ui';
import { hasSave } from './GameScreen';

const title = { fontFamily: FONT, fontSize: 30, lineHeight: 44, textAlign: 'center', color: C.orange, textShadowColor: C.line, textShadowOffset: { width: 4, height: 4 }, textShadowRadius: 1 };

export default function MenuScreen({ navigation }) {
  const [canContinue, setCanContinue] = useState(false);
  const [frame, setFrame] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setFrame((f) => f + 1), 180);
    return () => clearInterval(t);
  }, []);
  useFocusEffect(useCallback(() => setCanContinue(hasSave()), []));
  return (
    <ImageBackground source={require('../../assets/background/old_town.png')} style={{ flex: 1, justifyContent: 'center', padding: 40, gap: 16 }}>
      <Text style={[title, { transform: [{ translateY: Math.sin(frame / 2) * 5 }] }]}>WALL{'\n'}DEFENSE</Text>
      <View style={{ width: 80, height: 96, overflow: 'hidden', alignSelf: 'center' }}>
        <Image source={require('../../assets/sprites/zombie_brown_walk.png')} fadeDuration={0} style={{ width: 320, height: 96, transform: [{ translateX: -(frame % 4) * 80 }] }} />
      </View>
      {canContinue && <PixelButton title="CONTINUE" onPress={() => navigation.navigate('Game', { newGame: false })} />}
      <PixelButton title="NEW GAME" color={C.orange} onPress={() => navigation.navigate('Game', { newGame: true })} />
      <PixelButton title="SETTINGS" color={C.gray} onPress={() => navigation.navigate('Settings')} />
      <PixelButton title="ABOUT" color={C.panel} onPress={() => navigation.navigate('About')} />
    </ImageBackground>
  );
}
