import { useEffect, useRef, useState } from 'react';
import {
  Alert, Animated, Easing, Image, StyleSheet, TouchableOpacity, Vibration, View, useWindowDimensions,
} from 'react-native';
import { Text } from '../components/Text';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { setAudioModeAsync, useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { chakraDeep, fonts, neutralColors, poseColors, spacing, fontSize } from '../theme/tokens';
import { BreathPattern, Chakra, chakras, SessionStep } from '../content/chakras';
import { poseImages } from '../content/poseImages';

// Painted chakra symbols (transparent cut-outs). `fill` is how much of each image the
// lotus covers, so every lotus is drawn at the same visual size as the Root one.
const SYMBOLS: Record<string, { src: number; fill: number }> = {
  root:        { src: require('../assets/root-symbol.png'),         fill: 0.946 },
  sacral:      { src: require('../assets/symbol-sacral.png'),       fill: 0.83 },
  solarPlexus: { src: require('../assets/symbol-solar-plexus.png'), fill: 0.87 },
  heart:       { src: require('../assets/symbol-heart.png'),        fill: 0.89 },
  throat:      { src: require('../assets/symbol-throat.png'),       fill: 0.90 },
  thirdEye:    { src: require('../assets/symbol-third-eye.png'),    fill: 0.95 },
  crown:       { src: require('../assets/symbol-crown.png'),        fill: 0.91 },
};
const ROOT_FILL = SYMBOLS.root.fill;

// A soft 10-second looping tone at each chakra's frequency (chakra.frequency).
const TONES: Record<string, { src: number }> = {
  root:        { src: require('../assets/sounds/tone-root.wav') },
  sacral:      { src: require('../assets/sounds/tone-sacral.wav') },
  solarPlexus: { src: require('../assets/sounds/tone-solar-plexus.wav') },
  heart:       { src: require('../assets/sounds/tone-heart.wav') },
  throat:      { src: require('../assets/sounds/tone-throat.wav') },
  thirdEye:    { src: require('../assets/sounds/tone-third-eye.wav') },
  crown:       { src: require('../assets/sounds/tone-crown.wav') },
};
// A soft struck-bowl chime for when a pose's timer finishes
const CHIME = require('../assets/sounds/chime.wav');

// Breathing guide while the timer runs, paced by each step's breathing pattern.
type Cue = 'in' | 'hold' | 'out' | 'natural' | 'fire' | 'rest' | 'hum' | 'ha' | 'ah';
const CUE_TEXT: Record<Cue, string> = {
  in: 'Inhale', hold: 'Hold', out: 'Exhale', natural: 'Breathe naturally',
  fire: 'Breath of fire', rest: 'Rest', hum: 'Exhale · Hum', ha: 'Exhale · Ha', ah: 'Exhale · Ah',
};
// Each pattern repeats a cycle of [cue, seconds]. 'natural' is said once, at the start.
const PATTERNS: Record<BreathPattern, [Cue, number][]> = {
  steady:  [['in', 4], ['out', 4]],
  flowing: [['in', 4], ['out', 4]],
  calming: [['in', 4], ['out', 6]],
  box:     [['in', 4], ['hold', 4], ['out', 4], ['hold', 4]],
  hum:     [['in', 4], ['hum', 6]],
  ha:      [['in', 4], ['ha', 6]],
  ah:      [['in', 4], ['ah', 6]],
  fire:    [['fire', 20], ['rest', 10]],
  natural: [['natural', Number.MAX_SAFE_INTEGER]],
};
const FIRE_CAUTION =
  'Gentle option: breathe slowly instead. Skip breath of fire if you are pregnant, or have high blood pressure, a heart condition, or feel dizzy.';
// Where we are in the pattern after `elapsed` seconds: the cue, its length, and whether it starts now
function breathAt(pattern: BreathPattern, elapsed: number) {
  const cycle = PATTERNS[pattern];
  const total = cycle.reduce((sum, [, secs]) => sum + secs, 0);
  let t = elapsed % total;
  for (const [cue, secs] of cycle) {
    if (t < secs) return { cue, secs, startsNow: t === 0 };
    t -= secs;
  }
  return { cue: cycle[0][0], secs: cycle[0][1], startsNow: false };
}
// Spoken cues (ElevenLabs voice "Ruth", generated on a paid plan on 14 Dec 2026).
// The in/out clips say "Inhale" and "Exhale".
const VOICE_FILES: Record<Cue, number> = {
  in:      require('../assets/sounds/voice-breathe-in.mp3'),
  hold:    require('../assets/sounds/voice-hold.mp3'),
  out:     require('../assets/sounds/voice-breathe-out.mp3'),
  natural: require('../assets/sounds/voice-breathe-naturally.mp3'),
  fire:    require('../assets/sounds/voice-breath-of-fire.mp3'),
  rest:    require('../assets/sounds/voice-rest.mp3'),
  hum:     require('../assets/sounds/voice-hum.mp3'),
  ha:      require('../assets/sounds/voice-ha.mp3'),
  ah:      require('../assets/sounds/voice-ah.mp3'),
};

// Small line icons drawn with plain Views (no icon library)
function LotusIcon({ color }: { color: string }) {
  const petal = (rotate: string, dx: number) => (
    <View
      style={[styles.lotusPetal, { borderColor: color, transform: [{ translateX: dx }, { rotate }] }]}
    />
  );
  return (
    <View style={styles.lotusIcon} accessible={false}>
      {petal('-42deg', -5)}
      {petal('42deg', 5)}
      {petal('0deg', 0)}
    </View>
  );
}
function WaveIcon({ color }: { color: string }) {
  return (
    <View style={styles.waveIcon} accessible={false}>
      {[5, 10, 15, 10, 5].map((h, i) => (
        <View key={i} style={[styles.waveBar, { height: h, backgroundColor: color }]} />
      ))}
    </View>
  );
}

const formatTime = (total: number) =>
  `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;

// One page of the practice, all on one screen: a centered card with the chakra
// header, pose name, illustration (blends into the card), description,
// and the countdown. The big button below starts the timer, then
// pauses/resumes it, and becomes Next once the time is up. The timer lives only
// in this component's state and starts fresh on each page.
function StepPage({
  step, seconds, chakra, accent, label, isLast, onBack, onNext, onExit, hz, soundOn, onToggleSound, onTimerDone,
}: {
  step: SessionStep; seconds: number; chakra: Chakra; accent: string; label: string;
  isLast: boolean; onBack?: () => void; onNext: () => void; onExit: () => void;
  hz?: number; soundOn: boolean; onToggleSound: () => void; onTimerDone: () => void;
}) {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const compact = windowHeight < 740; // smaller phones: tighter text
  const [started, setStarted] = useState(false);
  const [running, setRunning] = useState(false);
  const [remaining, setRemaining] = useState(seconds);
  const progress = useRef(new Animated.Value(0)).current;
  const image = poseImages[step.key];

  useEffect(() => {
    if (!running || remaining <= 0) return;
    const fill = Animated.timing(progress, {
      toValue: (seconds - remaining + 1) / seconds,
      duration: 1000,
      easing: Easing.linear,
      useNativeDriver: false,
    });
    fill.start();
    const tick = setTimeout(() => setRemaining(r => r - 1), 1000);
    return () => {
      fill.stop();
      clearTimeout(tick);
    };
  }, [running, remaining, seconds, progress]);

  const done = remaining <= 0;

  // Breathing guide: follows this step's pattern while the timer runs. Each cue fades in and
  // out on the card, and a recorded voice says it softly (unless sound is muted).
  const breathing = running && !done;
  const elapsed = seconds - remaining;
  const { cue, secs: cueSecs, startsNow } = breathAt(step.breath, elapsed);
  const cueOpacity = useRef(new Animated.Value(0)).current;
  const firePulse = useRef(new Animated.Value(0.3)).current;
  const lastCue = useRef(-1);
  const voices: Record<Cue, ReturnType<typeof useAudioPlayer>> = {
    in: useAudioPlayer(VOICE_FILES.in),
    hold: useAudioPlayer(VOICE_FILES.hold),
    out: useAudioPlayer(VOICE_FILES.out),
    natural: useAudioPlayer(VOICE_FILES.natural),
    fire: useAudioPlayer(VOICE_FILES.fire),
    rest: useAudioPlayer(VOICE_FILES.rest),
    hum: useAudioPlayer(VOICE_FILES.hum),
    ha: useAudioPlayer(VOICE_FILES.ha),
    ah: useAudioPlayer(VOICE_FILES.ah),
  };
  useEffect(() => {
    if (!breathing) {
      Object.values(voices).forEach(v => v.pause());
      Animated.timing(cueOpacity, { toValue: 0, duration: 300, useNativeDriver: true }).start();
      return;
    }
    if (!startsNow || lastCue.current === elapsed) return;
    lastCue.current = elapsed;
    if (soundOn) {
      // Rewind, then play once the rewind has finished (playing straight away can be dropped)
      const voice = voices[cue];
      voice.volume = 1;
      voice.seekTo(0).then(() => voice.play(), () => voice.play());
    }
    // Show the cue for most of its length ("Breathe naturally" just for a few seconds)
    const shown = cue === 'natural' ? 3000 : cueSecs * 1000;
    cueOpacity.setValue(0);
    Animated.sequence([
      Animated.timing(cueOpacity, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.delay(Math.max(0, shown - 1600)),
      Animated.timing(cueOpacity, { toValue: 0, duration: 900, useNativeDriver: true }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [breathing, elapsed, startsNow, cue, cueSecs, soundOn, cueOpacity]);

  // Breath of fire: a dot pulses twice a second to keep the rhythm
  const firing = breathing && cue === 'fire';
  useEffect(() => {
    if (!firing) return;
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(firePulse, { toValue: 1, duration: 150, useNativeDriver: true }),
        Animated.timing(firePulse, { toValue: 0.3, duration: 350, useNativeDriver: true }),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, [firing, firePulse]);

  // Chime and vibrate once, when the countdown reaches zero (not when skipped)
  useEffect(() => {
    if (started && done) onTimerDone();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, done]);

  // The main button: Start → Pause/Resume → Next (or Finish)
  const buttonLabel = !started ? 'Start' : done ? (isLast ? 'Finish' : 'Next') : running ? 'Pause' : 'Resume';
  const onButtonPress = () => {
    if (!started) {
      setStarted(true);
      setRunning(true);
    } else if (done) {
      onNext();
    } else {
      setRunning(r => !r);
    }
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top + spacing.xs }]}>
      {/* Header: exit on the left, progress centered */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerSide} onPress={onExit} accessibilityLabel="Exit practice" hitSlop={8}>
          <Text style={styles.exitText}>✕</Text>
        </TouchableOpacity>
        <Text style={styles.progressLabel}>{label}</Text>
        {/* One mute button for all sound: bowl tone, chime and voice */}
        <View style={[styles.headerSide, styles.headerSideRight]}>
          <TouchableOpacity
            style={[styles.mutePill, { borderColor: soundOn ? accent : poseColors.gray }]}
            onPress={onToggleSound}
            hitSlop={8}
            accessibilityRole="switch"
            accessibilityState={{ checked: soundOn }}
            accessibilityLabel="Sound"
          >
            <Text style={[styles.muteText, { color: soundOn ? accent : poseColors.gray }]}>
              {soundOn ? '♪ Sound on' : '♪ Muted'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.cardWrap}>
        <View style={[styles.card, compact && styles.cardCompact]}>
          {/* Chakra header */}
          {SYMBOLS[chakra.id] ? (
            // Painted lotus (cut out, transparent) in place of the seed-sound circle
            <Image
              source={SYMBOLS[chakra.id].src}
              style={{
                width:  (compact ? 46 : 58) * (ROOT_FILL / SYMBOLS[chakra.id].fill),
                height: (compact ? 47 : 60) * (ROOT_FILL / SYMBOLS[chakra.id].fill),
              }}
              resizeMode="contain"
              accessible={false}
            />
          ) : (
            <View style={[styles.symbol, compact && styles.symbolCompact, { backgroundColor: accent }]}>
              <Text style={styles.symbolText}>{chakra.mantra}</Text>
            </View>
          )}
          {/* Pose name */}
          <Text style={[styles.poseName, compact && styles.poseNameCompact]}>{step.name.en}</Text>
          {step.sanskrit && <Text style={[styles.poseSanskrit, { color: accent }]}>{step.sanskrit}</Text>}

          {/* Illustration: takes all the space left, same colour as the card so it blends in */}
          <View style={[styles.imageBox, compact && styles.imageBoxCompact]}>
            {image && <Image source={image} style={styles.image} resizeMode="contain" />}
            {/* Breathing cue, fading in and out over the illustration */}
            <Animated.View pointerEvents="none" style={[styles.cueWrap, { opacity: cueOpacity }]}>
              <View style={styles.cuePill}>
                {firing && (
                  <Animated.View
                    style={[styles.fireDot, { backgroundColor: accent, opacity: firePulse, transform: [{ scale: firePulse }] }]}
                  />
                )}
                <Text style={[styles.cueText, { color: accent }]}>{CUE_TEXT[cue]}</Text>
              </View>
            </Animated.View>
          </View>

          <View style={styles.divider} />

          <Text style={[styles.description, compact && styles.descriptionCompact]}>{step.description.en}</Text>
          {step.breath === 'fire' && <Text style={styles.caution}>{FIRE_CAUTION}</Text>}

          {/* Info panel: chakra name · countdown · frequency, on a soft chakra-tinted panel.
              The progress line runs along its bottom edge. */}
          <View style={[styles.infoPanel, compact && styles.infoPanelCompact, { borderColor: `${accent}33` }]}>
            <View style={[StyleSheet.absoluteFill, { backgroundColor: `${accent}1A` }]} />
            <View style={styles.infoSheen} />

            <View style={styles.infoCol}>
              <LotusIcon color={accent} />
              <Text style={styles.infoSide} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.8}>
                {chakra.displayName.en}
              </Text>
            </View>
            <View style={[styles.infoDivider, { backgroundColor: `${accent}40` }]} />
            <View style={styles.infoCol}>
              <Text style={[styles.timerText, compact && styles.timerTextCompact, { color: accent }]}>
                {done ? 'Done' : formatTime(remaining)}
              </Text>
            </View>
            <View style={[styles.infoDivider, { backgroundColor: `${accent}40` }]} />
            <View style={styles.infoCol}>
              {hz ? <WaveIcon color={accent} /> : null}
              <Text style={styles.infoSide} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.8}>
                {hz ? `${hz} Hz` : ''}
              </Text>
            </View>

            <View style={[styles.infoTrack, { backgroundColor: `${accent}22` }]}>
              <Animated.View
                style={[
                  styles.fill,
                  {
                    backgroundColor: accent,
                    width: progress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }),
                  },
                ]}
              />
            </View>
          </View>
        </View>
      </View>

      {/* Bottom bar: Back · main button · Next */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing.sm }]}>
        <View style={styles.sideSlot}>
          {onBack && (
            <TouchableOpacity onPress={onBack} hitSlop={8}>
              <Text style={styles.sideText}>Back</Text>
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity
          style={[styles.mainButton, { backgroundColor: accent }]}
          onPress={onButtonPress}
          activeOpacity={0.85}
          accessibilityLabel={buttonLabel}
        >
          <Text style={styles.mainButtonText}>{buttonLabel}</Text>
        </TouchableOpacity>
        <View style={[styles.sideSlot, styles.sideSlotRight]}>
          {!done && (
            <TouchableOpacity onPress={onNext} hitSlop={8} accessibilityLabel="Next">
              <Text style={styles.sideText}>Next</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
}

export default function PracticeScreen() {
  const router = useRouter();
  const { chakraId, level } = useLocalSearchParams<{ chakraId?: string; level?: string }>();
  const [index, setIndex] = useState(0);

  const chakra = chakras.find(c => c.id === chakraId);
  const session = chakra?.sessions?.find(s => s.level === level);

  // The chakra's tone plays softly through the whole practice. One button mutes all sound
  // (tone, chime and voice); it starts on and nothing is remembered.
  const tone = chakra ? TONES[chakra.id] : undefined;
  const player = useAudioPlayer(tone?.src);
  const toneLoaded = useAudioPlayerStatus(player).isLoaded;
  const [soundOn, setSoundOn] = useState(true);
  const chime = useAudioPlayer(CHIME);
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }, []);
  useEffect(() => {
    // Start only once the tone file has loaded: in the installed app a play() sent before
    // then is ignored (Expo Go loads faster, which hid this)
    if (!tone || !toneLoaded) return;
    player.loop = true;
    player.volume = 0.5;
    if (soundOn) player.play();
    else player.pause();
  }, [soundOn, player, tone, toneLoaded]);

  // Chakras without sessions yet keep the simple placeholder
  if (!chakra || !session) {
    return (
      <View style={styles.placeholder}>
        <Text style={styles.heading}>Practice</Text>
        <TouchableOpacity style={styles.button} onPress={() => router.push('/closing-reflection')}>
          <Text style={styles.buttonText}>Finish</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const accent = chakraDeep[chakra.colorToken];
  const steps = [
    ...session.warmups.map(step => ({ step, section: 'Warm-up' })),
    ...session.poses.map(step => ({ step, section: 'Pose' })),
  ];
  // Suggested time: the session length shared evenly, rounded to 5 seconds
  const seconds = Math.max(15, Math.round(((session.minutes * 60) / steps.length) / 5) * 5);

  const current = steps[index];
  const isFirst = index === 0;
  const isLast = index === steps.length - 1;

  return (
    <StepPage
      key={current.step.key}
      step={current.step}
      seconds={seconds}
      chakra={chakra}
      accent={accent}
      label={`${index + 1} of ${steps.length}`}
      isLast={isLast}
      onBack={isFirst ? undefined : () => setIndex(i => i - 1)}
      onNext={() => {
        if (!isLast) return setIndex(i => i + 1);
        player.pause(); // the tone ends with the practice
        router.push({ pathname: '/closing-reflection', params: { chakraId: chakra.id } });
      }}
      hz={tone ? chakra.frequency : undefined}
      soundOn={soundOn}
      onToggleSound={() => setSoundOn(on => !on)}
      onTimerDone={() => {
        Vibration.vibrate();
        if (soundOn) {
          chime.volume = 0.8;
          chime.seekTo(0).then(() => chime.play(), () => chime.play());
        }
      }}
      onExit={() =>
        Alert.alert('End practice?', 'You will go back to the beginning.', [
          { text: 'Keep going', style: 'cancel' },
          { text: 'End practice', style: 'destructive', onPress: () => router.dismissAll() },
        ])
      }
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: poseColors.page,
  },

  // ── Header ────────────────────────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
  },
  headerSide: {
    width: 120,
    height: 36,
    justifyContent: 'center',
  },
  headerSideRight: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 6 },
  mutePill: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 3 },
  muteText: { fontFamily: fonts.bodyMedium, fontSize: 12 },
  exitText: {
    fontSize: fontSize.title,
    color: poseColors.gray,
  },
  progressLabel: {
    flex: 1,
    fontSize: fontSize.small,
    letterSpacing: 1.5,
    color: poseColors.gray,
    textTransform: 'uppercase',
    textAlign: 'center',
  },

  // ── Card (fills the space between header and bottom bar) ───────────────────
  cardWrap: {
    flex: 1,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xs,
    paddingBottom: spacing.sm,
  },
  card: {
    flex: 1,
    alignSelf: 'center',
    width: '100%',
    maxWidth: 480,
    alignItems: 'center',
    backgroundColor: poseColors.card,
    borderRadius: 24,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    shadowColor: '#202435',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.07,
    shadowRadius: 24,
    elevation: 3,
  },
  cardCompact: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
  },

  // Chakra header
  symbol: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  symbolCompact: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  symbolText: {
    fontSize: 13,
    letterSpacing: 1.5,
    color: '#FFFFFF',
  },
  poseName: {
    fontFamily: fonts.heading,
    fontSize: 28,
    color: poseColors.title,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  poseNameCompact: {
    fontSize: 24,
    marginTop: spacing.xs,
  },
  poseSanskrit: {
    fontFamily: fonts.headingItalic,
    fontSize: 17,
    textAlign: 'center',
    marginTop: 1,
  },

  // Illustration
  // The illustration runs to the card's edges (it shares the card colour, so it blends in)
  imageBox: {
    flex: 1,
    alignSelf: 'stretch',
    minHeight: 60,
    marginTop: 2,
    marginHorizontal: -spacing.lg,
  },
  imageBoxCompact: {
    marginHorizontal: -spacing.md,
  },
  cueWrap: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: spacing.sm,
    alignItems: 'center',
  },
  cuePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    paddingHorizontal: 18,
    paddingVertical: 6,
    borderRadius: 18,
  },
  cueText: {
    fontFamily: fonts.italic,
    fontSize: 22,
    letterSpacing: 0.5,
  },
  fireDot: { width: 12, height: 12, borderRadius: 6 },
  caution: {
    fontFamily: fonts.italic,
    fontSize: 12,
    lineHeight: 17,
    color: poseColors.gray,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  image: {
    flex: 1,
    width: '100%',
  },

  divider: {
    width: '85%',
    height: 1,
    backgroundColor: poseColors.hairline,
    marginVertical: spacing.sm,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: '#4A4A4A',
    textAlign: 'center',
  },
  descriptionCompact: {
    fontSize: 14,
    lineHeight: 20,
  },

  // Qualities

  // Countdown
  infoPanel: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'stretch',
    marginTop: spacing.md,
    paddingVertical: 14,
    paddingHorizontal: 6,
    borderRadius: 20,
    borderWidth: 1,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.55)',
  },
  infoPanelCompact: { marginTop: spacing.sm, paddingVertical: 10 },
  // soft light across the top half, for a gentle frosted depth
  infoSheen: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: '50%',
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
  },
  infoCol: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 5 },
  infoDivider: { width: 1, alignSelf: 'stretch', marginVertical: 4 },
  infoSide: {
    fontFamily: fonts.bodyMedium,
    fontSize: 13,
    letterSpacing: 0.4,
    color: neutralColors.textPrimary,
    textAlign: 'center',
  },
  timerText: {
    fontFamily: fonts.bodyBold,
    fontSize: 34,
    letterSpacing: 1,
    textAlign: 'center',
  },
  timerTextCompact: { fontSize: 30 },
  infoTrack: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 3 },
  lotusIcon: { width: 22, height: 14, alignItems: 'center', justifyContent: 'flex-end' },
  lotusPetal: {
    position: 'absolute',
    bottom: 0,
    width: 7,
    height: 13,
    borderRadius: 4,
    borderWidth: 1.2,
    backgroundColor: 'transparent',
  },
  waveIcon: { flexDirection: 'row', alignItems: 'center', gap: 2, height: 15 },
  waveBar: { width: 2, borderRadius: 1 },
  fill: {
    height: 3,
  },

  // ── Bottom bar ─────────────────────────────────────────────────────────────
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xs,
  },
  sideSlot: {
    width: 56,
    alignItems: 'flex-start',
  },
  sideSlotRight: {
    alignItems: 'flex-end',
  },
  sideText: {
    fontSize: fontSize.body,
    color: poseColors.gray,
    fontWeight: '600',
  },
  mainButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    borderRadius: 28,
    marginHorizontal: spacing.sm,
  },
  mainButtonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: 0.5,
  },

  // ── Placeholder (chakras without sessions yet) ─────────────────────────────
  placeholder: {
    flex: 1,
    backgroundColor: neutralColors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.lg,
  },
  heading: {
    fontSize: fontSize.heading,
    color: neutralColors.textPrimary,
    fontWeight: '600',
    marginBottom: spacing.xl,
  },
  button: {
    backgroundColor: neutralColors.textPrimary,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 16,
  },
  buttonText: {
    color: neutralColors.surface,
    fontSize: fontSize.body,
    fontWeight: '600',
  },
});
