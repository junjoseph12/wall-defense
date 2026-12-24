import { View, Image } from 'react-native';

const ART = {
  rifle: [require('../../assets/sprites/rifle_body.png'), require('../../assets/sprites/gun_rifle.png')],
  gunner: [require('../../assets/sprites/gunner_body.png'), require('../../assets/sprites/gun_gunner.png')],
  bomber: [require('../../assets/sprites/bomber_body.png'), require('../../assets/sprites/gun_bomber.png')],
};

// Body plus a separate gun that turns toward the target and kicks back when fired
export default function Soldier({ kind, angle, pop, fire, time, left, bottom }) {
  const [body, gun] = ART[kind];
  const breathe = Math.sin(time * 4 + left) * 1;
  return (
    <View style={{ position: 'absolute', width: 28, height: 28, left, bottom, transform: [{ translateY: breathe }, { scale: 1 + Math.sin((pop / 0.4) * Math.PI) * 0.5 }] }}>
      <Image source={body} fadeDuration={0} style={{ width: 28, height: 28 }} />
      <View style={{ position: 'absolute', left: 0, top: 10, width: 28, height: 10, transform: [{ rotate: `${angle}rad` }, { translateX: fire > 0 ? -3 : 0 }] }}>
        <Image source={gun} fadeDuration={0} style={{ width: 28, height: 10 }} />
        {fire > 0 && <View style={{ position: 'absolute', left: 27, top: 1, width: 8, height: 8, backgroundColor: '#fff3a0', borderWidth: 2, borderColor: '#f0a032', transform: [{ rotate: '45deg' }] }} />}
      </View>
    </View>
  );
}
