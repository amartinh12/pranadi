import { useState } from 'react';
import { Image, ScrollView, StyleSheet, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { Text } from '../components/Text';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { chakraColors, fonts, neutralColors } from '../theme/tokens';
import { chakras } from '../content/chakras';

// Closing page, shown after the last pose. Same watercolour, coloured hills and painted
// symbol as the chakra introduction, with small ways to carry the chakra through the day.
// (Artwork measurements are the same as in chakra-of-the-day.tsx.)
const artwork = require('../assets/chakra-intro.jpg');

const SYMBOLS: Record<string, { src: number; fill: number }> = {
  root:        { src: require('../assets/root-symbol.png'),         fill: 0.946 },
  sacral:      { src: require('../assets/symbol-sacral.png'),       fill: 0.83 },
  solarPlexus: { src: require('../assets/symbol-solar-plexus.png'), fill: 0.87 },
  heart:       { src: require('../assets/symbol-heart.png'),        fill: 0.89 },
  throat:      { src: require('../assets/symbol-throat.png'),       fill: 0.9 },
  crown:       { src: require('../assets/symbol-crown.png'),        fill: 0.915 },
  thirdEye:    { src: require('../assets/symbol-third-eye.png'),    fill: 1 }, // cropped to the lotus
};
const HILLS_Y = 1790;
const HILLS_H = 282;
const HILLS: Record<string, number> = {
  root:        require('../assets/hills-root.jpg'),
  sacral:      require('../assets/hills-sacral.jpg'),
  solarPlexus: require('../assets/hills-solar-plexus.jpg'),
  heart:       require('../assets/hills-heart.jpg'),
  throat:      require('../assets/hills-throat.jpg'),
  thirdEye:    require('../assets/hills-third-eye.jpg'),
  crown:       require('../assets/hills-crown.jpg'),
};
const LOTUS_CX = 470;
const LOTUS_CY = 303;
const LOTUS_D = 270;
const ART_W = 941;
const ART_H = 2072;
const LOTUS_BOTTOM = 445;
const HILLS_TOP = 1815;
const PAPER = '#FDEDDC';
const CARD = '#FEFCFA';
const CARD_BORDER = '#D9D1C8';

// Readable label colour on a chakra-coloured surface
function onColor(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v =>
    v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4),
  );
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return 1.05 / (L + 0.05) >= 4.5 ? '#FFFFFF' : neutralColors.textPrimary;
}

export default function ClosingReflectionScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { chakraId } = useLocalSearchParams<{ chakraId?: string }>();

  const chakra =
    chakras.find(c => c.id === chakraId) ??
    chakras.find(c => c.id === 'root') ??
    chakras[0];
  const accent = chakraColors[chakra.colorToken];
  const ink = onColor(accent);
  const carry = chakra.carryItWithYou;

  // Cover the screen on tall phones, fit whole on short/wide ones
  const tall = height / width >= 1.95;
  const scale = tall ? Math.max(width / ART_W, height / ART_H) : Math.min(width / ART_W, height / ART_H);
  const left0 = (width - ART_W * scale) / 2;
  const top0 = (height - ART_H * scale) / 2;
  const hillsY = top0 + HILLS_TOP * scale;

  const BUTTON_H = 56;
  const footerBottom = Math.max(insets.bottom + 12, height - hillsY + 4);
  const symbol = SYMBOLS[chakra.colorToken];
  const lotusBox = symbol ? LOTUS_D / symbol.fill : 0;
  const lotusSpace = symbol ? Math.max(0, top0 + LOTUS_BOTTOM * scale - (insets.top + 14)) : 0;
  // Shrink type and spacing just enough that everything fits on one screen (never below 70%)
  const viewH = height - (footerBottom + BUTTON_H + 10);
  const [fit, setFit] = useState(1);
  const onContentSize = (_w: number, h: number) => {
    if (h > viewH + 1 && fit > 0.7) setFit(f => Math.max(0.7, f * Math.max(0.9, viewH / h)));
  };
  const z = (n: number) => n * fit;
  const titleSize = z(Math.min(Math.max(width * 0.092, 32), 38));

  return (
    <View style={styles.screen}>
      <Image
        source={artwork}
        style={{ position: 'absolute', left: left0, top: top0, width: ART_W * scale, height: ART_H * scale }}
        accessible={false}
      />

      {HILLS[chakra.colorToken] && (
        <Image
          source={HILLS[chakra.colorToken]}
          style={{
            position: 'absolute',
            left: left0,
            top: top0 + HILLS_Y * scale,
            width: ART_W * scale,
            height: HILLS_H * scale,
          }}
          accessible={false}
        />
      )}

      {symbol && (
        <Image
          source={symbol.src}
          style={{
            position: 'absolute',
            left: left0 + (LOTUS_CX - lotusBox / 2) * scale,
            top: top0 + (LOTUS_CY - lotusBox / 2) * scale,
            width: lotusBox * scale,
            height: lotusBox * scale,
          }}
          resizeMode="contain"
          accessible={false}
        />
      )}

      <ScrollView
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: footerBottom + BUTTON_H + 10 }}
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 14, paddingBottom: z(12) }]}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={onContentSize}
      >
        <View style={{ height: lotusSpace }} />

        <Text style={[styles.title, { fontSize: titleSize, lineHeight: titleSize * 1.2, marginTop: z(14) }]} accessibilityRole="header">
          Carry It With You
        </Text>

        <Text style={[styles.descriptor, { fontSize: z(17), lineHeight: z(26), marginTop: z(10) }]}>Small ways to nurture your energy throughout the day.</Text>

        <View style={[styles.divider, { backgroundColor: accent, marginTop: z(18), marginBottom: z(20) }]} />

        {carry && (
          <View style={[styles.card, { paddingVertical: z(20), marginBottom: z(14) }]}>
            <View style={[styles.bar, { backgroundColor: accent }]} />
            {/* "Heart Chakra — Love & Compassion": chakra name, then its theme in italics on its own line */}
            <Text style={[styles.cardTitle, { fontSize: z(20), lineHeight: z(27), marginBottom: 0 }]}>{carry.title.en.split(' — ')[0]}</Text>
            {carry.title.en.includes(' — ') && (
              <Text style={[styles.cardTag, { fontSize: z(17), lineHeight: z(24) }]}>{carry.title.en.split(' — ')[1]}</Text>
            )}
            <View style={{ height: z(12) }} />
            {carry.tips.en.map(tip => (
              <View key={tip} style={[styles.tipRow, { marginBottom: z(9) }]}>
                <View style={[styles.dot, { backgroundColor: accent, marginTop: z(10) }]} />
                <Text style={[styles.tipText, { fontSize: z(17), lineHeight: z(25) }]}>{tip}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* ── Done, above the hills ── */}
      <View style={[styles.footer, { bottom: footerBottom }]}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: accent, height: BUTTON_H }]}
          onPress={() => router.replace('/')}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Done"
        >
          <Text style={[styles.buttonText, { color: ink }]}>Done</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: PAPER },
  scroll: { alignItems: 'center', paddingHorizontal: 28, paddingBottom: 12 },
  title: {
    fontFamily: fonts.heading,
    color: neutralColors.textPrimary,
    textAlign: 'center',
    marginTop: 14,
  },
  descriptor: {
    fontFamily: fonts.italic,
    fontSize: 17,
    lineHeight: 26,
    color: neutralColors.textSecondary,
    textAlign: 'center',
    marginTop: 10,
    maxWidth: 330,
  },
  divider: { width: 46, height: 3, borderRadius: 2, marginTop: 18, marginBottom: 20 },
  card: {
    width: '100%',
    backgroundColor: CARD,
    borderWidth: 1.5,
    borderColor: CARD_BORDER,
    borderRadius: 26,
    paddingVertical: 20,
    paddingLeft: 26,
    paddingRight: 22,
    marginBottom: 14,
  },
  bar: { position: 'absolute', left: -1, top: -1, bottom: -1, width: 7, borderRadius: 4 },
  cardTag: {
    fontFamily: fonts.italic,
    color: neutralColors.textSecondary,
    marginTop: 2,
  },
  cardTitle: {
    fontFamily: fonts.heading,
    fontSize: 20,
    lineHeight: 27,
    color: neutralColors.textPrimary,
    marginBottom: 12,
  },
  tipRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 9 },
  dot: { width: 6, height: 6, borderRadius: 3, marginTop: 10 },
  tipText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 17,
    lineHeight: 25,
    color: neutralColors.textPrimary,
  },
  footer: { position: 'absolute', left: 0, right: 0, alignItems: 'center' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 56,
    borderRadius: 28,
    gap: 8,
  },
  buttonText: { fontFamily: fonts.bodyMedium, fontSize: 17, letterSpacing: 0.5 },
});
