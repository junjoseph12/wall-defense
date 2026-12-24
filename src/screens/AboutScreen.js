import { View, Text, Image, Pressable, ScrollView, Linking, StyleSheet } from 'react-native';
import { C, FONT } from '../components/ui';

export default function AboutScreen({ navigation }) {
  const openGithub = () => {
    Linking.openURL('https://github.com/junjoseph12').catch((e) =>
      console.warn('Could not open link', e)
    );
  };

  return (
    <View style={styles.screen}>
      <View pointerEvents="none" style={styles.glowRed} />
      <View pointerEvents="none" style={styles.glowGreen} />

      <View style={styles.card}>
        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.kicker}>INTEL & CREDITS</Text>
          <Text style={styles.title}>
            ABOUT <Text style={styles.titleAccent}>THE GAME</Text>
          </Text>

          <View style={styles.divider} />

          {/* Game Description */}
          <View style={styles.sectionBox}>
            <Text style={styles.sectionLabel}>MISSION BRIEF</Text>
            <Text style={styles.bodyText}>
              <Text style={styles.bold}>Wall Defense</Text> is a pixel-art zombie siege game built with React Native. Command your
              Rifleman, Gunner and Bomber, upgrade the wall, and hold back waves of Walkers,
              Runners and Tanks before they reach the building.
            </Text>
          </View>

          {/* Developer Card (GitHub link only) */}
          <View style={styles.devCard}>
            <View style={styles.devHeader}>
              <View style={styles.avatarWrap}>
                <Image
                  source={require('../../assets/profile.jpg')}
                  style={styles.avatar}
                  resizeMode="cover"
                />
              </View>
              <View style={styles.devMeta}>
                <Text style={styles.devRole}>DEVELOPED BY</Text>
                <Text style={styles.devName}>superrsuaveee</Text>
                <Text style={styles.devHandle}>@junjoseph12</Text>
              </View>
            </View>

            <Pressable
              style={({ pressed }) => [styles.githubBtn, pressed && styles.pressed]}
              onPress={openGithub}
            >
              <Text style={styles.githubBtnText}>↗  VIEW GITHUB (junjoseph12)</Text>
            </Pressable>
          </View>
        </ScrollView>

        <Pressable
          style={({ pressed }) => [styles.backBtn, pressed && styles.pressed]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>←  BACK</Text>
        </Pressable>
      </View>
    </View>
  );
}

const px = { fontFamily: FONT, color: C.text };
const box = { borderWidth: 4, borderColor: C.line, padding: 12, marginBottom: 12 };
const btn = { ...box, borderBottomWidth: 8, alignItems: 'center', marginBottom: 0 };

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg, padding: 18, paddingVertical: 44 },
  glowRed: { position: 'absolute', top: -80, left: -80, width: 240, height: 240, borderRadius: 120, backgroundColor: '#d6404033' },
  glowGreen: { position: 'absolute', bottom: -80, right: -80, width: 240, height: 240, borderRadius: 120, backgroundColor: '#7eb24833' },
  card: { flex: 1, backgroundColor: C.panel, borderWidth: 4, borderColor: C.line, padding: 14, gap: 12 },
  scrollContent: { paddingBottom: 8 },
  kicker: { ...px, fontSize: 8, color: C.orange, marginBottom: 10 },
  title: { ...px, fontSize: 16, lineHeight: 26 },
  titleAccent: { color: C.orange },
  divider: { height: 4, backgroundColor: C.line, marginVertical: 14 },
  sectionBox: { ...box, backgroundColor: C.bg },
  sectionLabel: { ...px, fontSize: 10, color: '#7eb248', marginBottom: 10 },
  bodyText: { ...px, fontSize: 8, lineHeight: 15, color: C.dim },
  bold: { color: C.text },
  devCard: { ...box, backgroundColor: C.bg },
  devHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 },
  avatarWrap: { borderWidth: 4, borderColor: C.orange },
  avatar: { width: 64, height: 64 },
  devMeta: { flex: 1, gap: 8 },
  devRole: { ...px, fontSize: 7, color: C.dim },
  devName: { ...px, fontSize: 9 },
  devHandle: { ...px, fontSize: 8, color: C.blue },
  githubBtn: { ...btn, backgroundColor: C.blue },
  githubBtnText: { ...px, fontSize: 8, textAlign: 'center' },
  backBtn: { ...btn, backgroundColor: C.gray },
  backText: { ...px, fontSize: 10 },
  pressed: { opacity: 0.7 },
});
