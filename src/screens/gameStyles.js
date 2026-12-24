import { StyleSheet } from 'react-native';
import { C, FONT } from '../components/ui';
import { WALL_X, WALL_W } from '../game/engine';

const px = { fontFamily: FONT, color: C.text };
const block = { borderWidth: 4, borderColor: C.line, borderRadius: 0 };
export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  field: { flex: 1, overflow: 'hidden' },
  bg: { position: 'absolute', bottom: 0, width: '100%', height: '100%' },
  wall: { position: 'absolute', left: WALL_X, width: WALL_W, flexDirection: 'row', flexWrap: 'wrap', overflow: 'hidden' },
  ground: { position: 'absolute', left: 0, right: 0, bottom: 0, backgroundColor: '#25222c', borderTopWidth: 4, borderColor: '#6e646e' },
  danger: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, borderWidth: 8, borderColor: '#ff2030' },
  hud: { position: 'absolute', top: 45, left: 12, right: 12, flexDirection: 'row', justifyContent: 'space-between' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  big: { ...px, fontSize: 12 },
  title: { ...px, fontSize: 10, lineHeight: 16 },
  info: { ...px, fontSize: 7, lineHeight: 12, color: C.dim },
  over: { ...StyleSheet.absoluteFillObject, backgroundColor: '#000b', alignItems: 'center', justifyContent: 'center', gap: 16 },
  hpBar: { ...block, height: 28, margin: 8, backgroundColor: '#400', justifyContent: 'center' },
  hpFill: { position: 'absolute', left: 0, top: 0, bottom: 0, backgroundColor: '#d64040' },
  hpText: { ...px, fontSize: 9, textAlign: 'center' },
  panel: { paddingHorizontal: 8, paddingBottom: 36, gap: 6 },
  card: { ...block, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: C.panel, padding: 8 },
  price: { ...block, minWidth: 90, padding: 8, alignItems: 'center', backgroundColor: C.gray },
  canBuy: { backgroundColor: C.blue },
});
