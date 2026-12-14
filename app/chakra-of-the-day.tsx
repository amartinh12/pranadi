import { useState } from 'react';
import {
  Image, KeyboardAvoidingView, Modal, Pressable, ScrollView, StyleSheet, TextInput, TouchableOpacity, View,
  useWindowDimensions,
} from 'react-native';
import { Text } from '../components/Text';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { chakraColors, fonts, neutralColors } from '../theme/tokens';
import { chakras } from '../content/chakras';

// Chakra introduction. The watercolour (botanical corners and hills only, no symbol or
// cards) is shared by all seven chakras; the divider, affirmation accent and
// Continue button take the chosen chakra's colour. Everything written is real UI.
const artwork = require('../assets/chakra-intro.jpg');

// Painted symbols (transparent cut-outs). `fill` is how much of each
// image the lotus itself covers, so every lotus is drawn at the same visual size.
const SYMBOLS: Record<string, { src: number; fill: number }> = {
  root:        { src: require('../assets/root-symbol.png'),         fill: 0.946 },
  sacral:      { src: require('../assets/symbol-sacral.png'),       fill: 0.83 },
  solarPlexus: { src: require('../assets/symbol-solar-plexus.png'), fill: 0.87 },
  heart:       { src: require('../assets/symbol-heart.png'),        fill: 0.89 },
  throat:      { src: require('../assets/symbol-throat.png'),       fill: 0.9 },
  crown:       { src: require('../assets/symbol-crown.png'),        fill: 0.915 },
  thirdEye:    { src: require('../assets/symbol-third-eye.png'),    fill: 1 }, // cropped to the lotus
};
// The page's painted hills recoloured in each chakra's colour: a strip laid over the bottom
// of the shared background, starting where the hills begin.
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
const LOTUS_CX = 470;  // where the symbol sits on the page, in artwork pixels
const LOTUS_CY = 303;
const LOTUS_D = 270;   // its width
const ART_W = 941;
const ART_H = 2072;
const LOTUS_BOTTOM = 445; // bottom of the symbol area, in artwork pixels
const HILLS_TOP = 1815; // where the painted hills begin, in artwork pixels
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

export default function ChakraOfTheDayScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const { chakraId } = useLocalSearchParams<{ chakraId?: string }>();

  // Look up the chosen chakra; default to root if param missing or unrecognised
  const chakra =
    chakras.find(c => c.id === chakraId) ??
    chakras.find(c => c.id === 'root') ??
    chakras[0];
  const accent = chakraColors[chakra.colorToken];
  const ink = onColor(accent);

  // The reflection lives only in memory while this screen is open. Nothing is saved.
  const [reflection, setReflection] = useState('');
  const [writing, setWriting] = useState(false);

  // Cover the screen on tall phones, fit whole on short/wide ones
  const tall = height / width >= 1.95;
  const scale = tall ? Math.max(width / ART_W, height / ART_H) : Math.min(width / ART_W, height / ART_H);
  const left0 = (width - ART_W * scale) / 2;
  const top0 = (height - ART_H * scale) / 2;
  const hillsY = top0 + HILLS_TOP * scale;

  const BUTTON_H = 56;
  const footerBottom = Math.max(insets.bottom + 12, height - hillsY + 4);
  // Room for the painted lotus at the top of the page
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
  const cardFit = { paddingVertical: z(18), marginBottom: z(14) };
  const labelFit = { fontSize: z(12), marginBottom: z(8) };
  const textFit = { fontSize: z(18), lineHeight: z(27) };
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

        <Text
          style={[styles.title, { fontSize: titleSize, lineHeight: titleSize * 1.2, marginTop: z(14) }]}
          accessibilityRole="header"
        >
          {chakra.displayName.en}
        </Text>

        <Text style={[styles.descriptor, { fontSize: z(17), lineHeight: z(26), marginTop: z(10) }]}>{chakra.descriptor.en}</Text>

        {/* ── Sanskrit name · element · frequency ── */}
        <View style={[styles.facts, { marginTop: z(16) }]}>
          {[
            { label: 'SANSKRIT', value: chakra.sanskritName },
            { label: 'ELEMENT', value: chakra.element.en },
            { label: 'FREQUENCY', value: `${chakra.frequency} Hz` },
          ].map((f, i) => (
            <View key={f.label} style={[styles.fact, i > 0 && { borderLeftWidth: 1, borderLeftColor: accent }]}>
              <Text style={[styles.factLabel, { fontSize: z(11) }]}>{f.label}</Text>
              <Text
                style={[styles.factValue, { fontSize: z(16), lineHeight: z(21) }]}
                numberOfLines={2}
                adjustsFontSizeToFit
                minimumFontScale={0.8}
              >
                {f.value}
              </Text>
            </View>
          ))}
        </View>

        <View style={[styles.divider, { backgroundColor: accent, marginTop: z(18), marginBottom: z(20) }]} />

        {/* ── Affirmation ── */}
        <View style={[styles.card, cardFit]}>
          <View style={[styles.bar, { backgroundColor: accent }]} />
          <Text style={[styles.label, labelFit]}>AFFIRMATION</Text>
          <Text style={[styles.statement, { color: accent, fontSize: z(20), lineHeight: z(26), marginBottom: z(4) }]}>
            {chakra.shortStatement.en}
          </Text>
          <Text style={[styles.cardText, textFit]}>“{chakra.affirmation.en}”</Text>
        </View>

        {/* ── Journal prompt ── */}
        <View style={[styles.card, cardFit]}>
          <View style={[styles.bar, { backgroundColor: '#D3CAC0' }]} />
          <Text style={[styles.label, labelFit]}>JOURNAL PROMPT</Text>
          <Text style={[styles.cardText, textFit]}>“{chakra.journalPrompt.en}”</Text>
        </View>

        {/* ── My reflection: tap to open the writing window (optional, kept in memory only) ── */}
        <TouchableOpacity
          style={[styles.reflectionButton, { borderColor: accent, height: z(46), marginTop: z(4) }]}
          onPress={() => setWriting(true)}
          activeOpacity={0.7}
          accessibilityRole="button"
          accessibilityLabel="My reflection. Opens a space to write."
        >
          <Text style={[styles.pencil, { color: accent }]} accessible={false}>✎</Text>
          <Text style={styles.reflectionButtonText}>MY REFLECTION</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* ── Writing window ── */}
      <Modal visible={writing} transparent animationType="slide" onRequestClose={() => setWriting(false)}>
        <KeyboardAvoidingView style={styles.sheetWrap} behavior="padding">
          <Pressable style={StyleSheet.absoluteFill} onPress={() => setWriting(false)} accessible={false} />
          <View style={[styles.sheet, { paddingBottom: insets.bottom + 18 }]}>
            <View style={styles.reflectionHeading}>
              <Text style={[styles.pencil, { color: accent }]} accessible={false}>✎</Text>
              <Text style={[styles.label, { marginBottom: 0 }]}>MY REFLECTION</Text>
            </View>
            <Text style={styles.sheetPrompt}>“{chakra.journalPrompt.en}”</Text>
            <TextInput
              style={[styles.reflectionInput, { borderColor: accent }]}
              value={reflection}
              onChangeText={setReflection}
              placeholder="Let your thoughts flow..."
              placeholderTextColor={neutralColors.textSecondary}
              selectionColor={accent}
              multiline
              autoFocus
              textAlignVertical="top"
              accessibilityLabel={`My reflection on: ${chakra.journalPrompt.en}`}
            />
            <TouchableOpacity
              style={[styles.sheetDone, { backgroundColor: accent }]}
              onPress={() => setWriting(false)}
              activeOpacity={0.85}
              accessibilityRole="button"
              accessibilityLabel="Done"
            >
              <Text style={[styles.buttonText, { color: ink }]}>Done</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </Modal>

      {/* ── Continue, above the hills ── */}
      <View style={[styles.footer, { bottom: footerBottom }]}>
        <TouchableOpacity
          style={[styles.button, { backgroundColor: accent, height: BUTTON_H }]}
          onPress={() => router.push({ pathname: '/intensity', params: { chakraId: chakra.id } })}
          activeOpacity={0.85}
          accessibilityRole="button"
          accessibilityLabel="Continue"
        >
          <Text style={[styles.buttonText, { color: ink }]}>Continue</Text>
          <Text style={[styles.buttonText, { color: ink }]}>→</Text>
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
  facts: { flexDirection: 'row', alignSelf: 'stretch', justifyContent: 'center' },
  fact: { flex: 1, alignItems: 'center', paddingHorizontal: 6 },
  factLabel: { fontFamily: fonts.bodyMedium, letterSpacing: 1.4, color: neutralColors.textSecondary, marginBottom: 4 },
  factValue: { fontFamily: fonts.heading, color: neutralColors.textPrimary, textAlign: 'center' },
  divider: { width: 46, height: 3, borderRadius: 2, marginTop: 18, marginBottom: 20 },
  card: {
    width: '100%',
    backgroundColor: CARD,
    borderWidth: 1.5,
    borderColor: CARD_BORDER,
    borderRadius: 26,
    paddingVertical: 18,
    paddingLeft: 26,
    paddingRight: 22,
    marginBottom: 14,
  },
  bar: { position: 'absolute', left: -1, top: -1, bottom: -1, width: 7, borderRadius: 4 },
  label: {
    fontFamily: fonts.bodyMedium,
    fontSize: 12,
    letterSpacing: 1.6,
    color: neutralColors.textSecondary,
    marginBottom: 8,
  },
  statement: { fontFamily: fonts.heading, letterSpacing: 1.5 },
  cardText: {
    fontFamily: fonts.body,
    fontSize: 18,
    lineHeight: 27,
    color: neutralColors.textPrimary,
    textAlign: 'left',
  },
  reflectionHeading: {
    flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 8, paddingVertical: 8, paddingLeft: 6,
  },
  reflectionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    height: 46,
    paddingHorizontal: 26,
    marginTop: 4,
    marginBottom: 6,
    borderRadius: 23,
    borderWidth: 1.5,
    backgroundColor: CARD,
    shadowColor: '#2B241E',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  reflectionButtonText: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    letterSpacing: 1.6,
    color: neutralColors.textPrimary,
  },
  pencil: { fontSize: 17, lineHeight: 20 },
  sheetWrap: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(43, 36, 30, 0.25)' },
  sheet: {
    backgroundColor: PAPER,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingTop: 14,
    paddingHorizontal: 24,
  },
  sheetPrompt: {
    fontFamily: fonts.italic,
    fontSize: 16,
    lineHeight: 24,
    color: neutralColors.textSecondary,
    marginTop: 4,
    marginBottom: 14,
  },
  sheetDone: {
    alignSelf: 'center',
    marginTop: 16,
    height: 50,
    paddingHorizontal: 48,
    borderRadius: 25,
    justifyContent: 'center',
  },
  reflectionInput: {
    minHeight: 160,
    maxHeight: 280,
    backgroundColor: CARD,
    borderWidth: 1,
    borderRadius: 22,
    paddingTop: 16,
    paddingBottom: 16,
    paddingHorizontal: 20,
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
