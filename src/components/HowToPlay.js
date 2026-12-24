import { Modal, View, Text, ScrollView } from 'react-native';
import { PixelButton, C, FONT } from './ui';
import { BOMBER_STAGE, BOMBER_SECONDS, KILLS_PER_STAGE } from '../game/engine';

const INFO = [
  ['GOAL', 'Stop the zombies from climbing the wall and reaching the building. If wall health hits 0, you lose.'],
  ['COINS', 'Soldiers shoot on their own. Each kill pays coins. Tap a shop card to buy.'],
  ['STAGES', `${KILLS_PER_STAGE} kills clears a stage and restores 5 health. Zombies get tougher and faster.`],
  ['WALL', 'Upgrading makes it taller and fully repairs it. It is expensive, so plan ahead.'],
  ['RIFLEMAN', 'Your first soldier. Damage doubles every 20 levels.'],
  ['GUNNER', 'Fires very fast. Damage doubles every 20 levels.'],
  ['BOMBER', `Huge area damage. Unlocks at stage ${BOMBER_STAGE} for 50000 coins and fires for ${BOMBER_SECONDS / 60} minutes. Can be bought again.`],
  ['ZOMBIES', 'Walker: normal. Runner (stage 3+): fast but weak. Tank (stage 5+): slow, very tough, hits 3x harder.'],
];

export default function HowToPlay({ visible, onClose }) {
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: '#000c', justifyContent: 'center', padding: 20 }}>
        <View style={{ maxHeight: '85%', backgroundColor: C.panel, borderWidth: 4, borderColor: C.orange, padding: 14, gap: 12 }}>
          <Text style={{ fontFamily: FONT, color: C.orange, fontSize: 14, textAlign: 'center' }}>HOW TO PLAY</Text>
          <ScrollView>
            {INFO.map(([head, body]) => (
              <View key={head} style={{ marginBottom: 14 }}>
                <Text style={{ fontFamily: FONT, color: C.text, fontSize: 10, marginBottom: 6 }}>{head}</Text>
                <Text style={{ fontFamily: FONT, color: C.dim, fontSize: 8, lineHeight: 14 }}>{body}</Text>
              </View>
            ))}
          </ScrollView>
          <PixelButton title="GOT IT!" onPress={onClose} />
        </View>
      </View>
    </Modal>
  );
}
