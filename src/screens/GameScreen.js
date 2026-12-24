import { useCallback, useEffect, useRef, useState } from 'react';
import { View, Text, Image, Pressable, StatusBar, Vibration } from 'react-native';
import { useAudioPlayer } from 'expo-audio';
import { useFocusEffect } from '@react-navigation/native';
import { useSettings } from '../context/settings';
import { PixelButton, C } from '../components/ui';
import { Sprite, Trail, Burst } from '../components/effects';
import Soldier from '../components/Soldier';
import HowToPlay from '../components/HowToPlay';
import * as E from '../game/engine';
import { s } from './gameStyles';

const SKINS = [require('../../assets/sprites/zombie_brown_walk.png'), require('../../assets/sprites/zombie_blue_walk.png'), require('../../assets/sprites/zombie_purple_walk.png')];
const SPECIAL = { runner: require('../../assets/sprites/zombie_runner_walk.png'), tank: require('../../assets/sprites/zombie_tank_walk.png') };
const BGS = [require('../../assets/background/old_town.png'), require('../../assets/background/metro.png'), require('../../assets/background/refinery.png')];
const ICONS = { wall: require('../../assets/ui/icon_wall.png'), rifle: require('../../assets/ui/icon_rifle.png'), gunner: require('../../assets/ui/icon_gunner.png'), bomber: require('../../assets/ui/icon_bomber.png') };
const TILE = require('../../assets/sprites/wall_tile.png');
const TOP = require('../../assets/sprites/wall_top.png');
const BUILDING = require('../../assets/sprites/building.png');
const BLOOD = require('../../assets/sprites/blood.png');
const CLOUD = require('../../assets/sprites/cloud.png');
const COIN = require('../../assets/ui/coin.png');

let saved = null;
export const hasSave = () => !!saved && saved.hp > 0;

export default function GameScreen({ navigation, route }) {
  const { settings } = useSettings();
  const game = useRef(null);
  if (!game.current) game.current = !route.params?.newGame && hasSave() ? saved : (saved = E.fresh());
  const size = useRef({ w: 0, h: 0 });
  const [help, setHelp] = useState(!!route.params?.newGame);
  const paused = useRef(help);
  paused.current = help;
  const [, setTick] = useState(0);

  const sounds = {
    rifle: useAudioPlayer(require('../../assets/sounds/shoot.wav')),
    gunner: useAudioPlayer(require('../../assets/sounds/gunner.wav')),
    bomb: useAudioPlayer(require('../../assets/sounds/bomb.wav')),
    coin: useAudioPlayer(require('../../assets/sounds/coin.wav')),
    up: useAudioPlayer(require('../../assets/sounds/upgrade.wav')),
  };
  const music = useAudioPlayer(require('../../assets/sounds/music.wav'));
  const play = (name) => {
    if (!settings.sound) return;
    sounds[name].seekTo(0);
    sounds[name].play();
  };

  useFocusEffect(useCallback(() => {
    if (!settings.music) return;
    music.loop = true;
    music.volume = 0.4;
    music.play();
    return () => { try { music.pause(); } catch {} };
  }, [settings.music]));

  useEffect(() => {
    let last = Date.now();
    const timer = setInterval(() => {
      const now = Date.now();
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const { w, h } = size.current;
      if (!w || paused.current) return;
      const alive = game.current.hp > 0;
      E.update(game.current, dt, w, h, play);
      if (settings.vibration && alive && game.current.hp <= 0) Vibration.vibrate(500);
      setTick((t) => t + 1);
    }, 33);
    return () => clearInterval(timer);
  }, []);

  const g = game.current;
  const G = E.GROUND;
  const top = g.shownH + G;
  const shake = g.shake > 0 ? Math.sin(g.time * 70) * g.shake * 12 : 0;

  const card = (id, title, info, locked) => (
    <Pressable key={id} onPressIn={() => E.purchase(g, id) && play('up')} style={[s.card, locked && { opacity: 0.5 }]}>
      <Image source={ICONS[id]} style={{ width: 34, height: 34 }} />
      <View style={{ flex: 1, marginLeft: 8 }}>
        <Text style={s.title}>{title}</Text>
        <Text style={s.info}>{info}</Text>
      </View>
      <View style={[s.price, !locked && g.coins >= E.cost[id](g) && s.canBuy]}>
        <View style={s.row}>
          <Image source={COIN} style={{ width: 14, height: 14 }} />
          <Text style={s.title}>{E.cost[id](g)}</Text>
        </View>
      </View>
    </Pressable>
  );

  const left = Math.ceil(g.bomber);
  const clock = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  const soldier = (kind) => (
    <Soldier kind={kind} angle={g.aim[kind]} pop={g.pop[kind]} fire={g.fire[kind]} time={g.time} left={E.WALL_X + E.SOLDIER_X[kind]} bottom={top + (kind === 'rifle' ? 0 : g.drop * 200)} />
  );

  return (
    <View style={s.screen}>
      <StatusBar barStyle="light-content" />
      <HowToPlay visible={help} onClose={() => setHelp(false)} />
      <View style={s.field} onLayout={(e) => (size.current = { w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
        <Image source={BGS[(g.stage - 1) % 3]} style={s.bg} resizeMode="cover" />
        {[0, 1, 2].map((i) => <Image key={i} source={CLOUD} style={{ position: 'absolute', width: 160, height: 56, top: 110 + i * 70, left: ((g.time * (8 + i * 5) + i * 190) % (size.current.w + 160)) - 160 }} />)}
        <View style={[s.ground, { height: G }]} />
        <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, transform: [{ translateX: shake }] }}>
        <Image source={BUILDING} style={{ position: 'absolute', left: 0, bottom: G, width: 64, height: 300 }} />
        <View style={{ position: 'absolute', left: 29, bottom: G + 298, width: 6, height: 6, backgroundColor: '#ff4040', opacity: g.time % 1 < 0.5 ? 1 : 0.15 }} />
        <View style={[s.wall, { height: g.shownH, bottom: G }]}>
          {Array.from({ length: Math.ceil(g.shownH / 21) * 3 }, (_, i) => <Image key={i} source={TILE} style={{ width: 28, height: 21 }} />)}
        </View>
        <Image source={TOP} style={{ position: 'absolute', left: E.WALL_X, bottom: top, width: E.WALL_W, height: 20 }} />
        {g.bomber > 0 && soldier('bomber')}
        {g.gunner > 0 && soldier('gunner')}
        {soldier('rifle')}
        {g.zombies.map((z) => (
          <Sprite key={z.id} source={SPECIAL[z.type] || SKINS[z.skin]} frames={4} frame={Math.floor(g.time * (z.type === 'runner' ? 12 : 6) + z.id) % 4} w={E.TYPES[z.type].w} h={E.TYPES[z.type].h} style={{ left: z.x, bottom: z.y + G, opacity: z.flash > 0 ? 0.45 : 1 }} />
        ))}
        {g.corpses.map((c) => (
          <Sprite key={c.id} source={SPECIAL[c.type] || SKINS[c.skin]} frames={4} frame={0} w={E.TYPES[c.type].w} h={E.TYPES[c.type].h} style={{ left: c.x + c.age * 20, bottom: Math.max(G - 10, c.y + G - c.age * c.age * 260), opacity: 1 - c.age / 0.6, transform: [{ rotate: `${c.age * 150}deg` }] }} />
        ))}
        {g.blood.map((b) => <Sprite key={b.id} source={BLOOD} frames={4} frame={Math.min(3, Math.floor(b.age / 0.07))} w={36} h={36} style={{ left: b.x - 18, bottom: b.y + G - 18 }} />)}
        {g.trails.map(({ id, ...t }) => <Trail key={id} {...t} />)}
        {g.bombs.map((b) => (
          <View key={b.id} style={{ position: 'absolute', width: 10, height: 10, backgroundColor: '#222', borderWidth: 2, borderColor: '#f0a032', left: b.x1 + (b.x2 - b.x1) * b.t - 5, bottom: b.y1 + (b.y2 - b.y1) * b.t + Math.sin(b.t * Math.PI) * 60 - 5 }} />
        ))}
        {g.fx.map(({ id, ...f }) => <Burst key={id} {...f} />)}
        </View>
        {g.biting && g.hp > 0 && <View pointerEvents="none" style={[s.danger, { opacity: 0.35 + Math.sin(g.time * 10) * 0.3 }]} />}
        <View style={s.hud}>
          <View style={s.row}>
            <Image source={COIN} style={{ width: 24, height: 24 }} />
            <Text style={s.big}>{g.coins}</Text>
          </View>
          <Text style={s.big}>STAGE {g.stage} {g.kills}/{E.KILLS_PER_STAGE}</Text>
        </View>
        <View style={[s.row, { position: 'absolute', top: 90, left: 12 }]}>
          <PixelButton small title="MENU" color={C.gray} onPress={() => navigation.goBack()} />
          <PixelButton small title="?" color={C.orange} onPress={() => setHelp(true)} />
        </View>
        {g.hp <= 0 && (
          <Pressable style={s.over} onPress={() => (game.current = saved = E.fresh())}>
            <Text style={s.big}>The wall fell!</Text>
            <Text style={s.title}>Tap to restart</Text>
          </Pressable>
        )}
      </View>
      <View style={s.hpBar}>
        <View style={[s.hpFill, { width: `${(g.hp / 20) * 100}%` }]} />
        <Text style={s.hpText}>{Math.ceil(g.hp)} / 20</Text>
      </View>
      <View style={s.panel}>
        {card('wall', `Wall Lv.${g.wall}`, 'Taller, full repair')}
        {card('rifle', `Rifle Lv.${g.rifle}`, `Damage ${E.damage.rifle(g.rifle)}`)}
        {card('gunner', g.gunner ? `Gunner Lv.${g.gunner}` : 'Hire Gunner', `Damage ${E.damage.gunner(Math.max(1, g.gunner))}`)}
        {card('bomber', 'Bomber', g.bomber > 0 ? `Firing ${clock}` : g.stage < E.BOMBER_STAGE ? `Unlocks stage ${E.BOMBER_STAGE}` : 'Fires for 2 minutes', g.stage < E.BOMBER_STAGE || g.bomber > 0)}
      </View>
    </View>
  );
}
