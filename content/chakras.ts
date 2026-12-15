import { chakraColors } from '../theme/tokens';

// ─── i18n Primitives ─────────────────────────────────────────────────────────
// No library dependency — plain typed structure. A proper i18n library can be
// layered on top later if needed.

export type LocalizedString = { en: string; es: string };
export type LocalizedList   = { en: string[]; es: string[] };

export type PranaEnergy = {
  low:      LocalizedString;
  balanced: LocalizedString;
  high:     LocalizedString;
};

// ─── Practice Session Types ──────────────────────────────────────────────────
// Text only — no images are bundled, to keep the app small. `key` matches the
// illustration file name in Drive (e.g. "root_pose1") so images can be added later.

export type SessionStep = {
  key:         string;
  name:        LocalizedString;
  description: LocalizedString;   // how to do it, shown on the step's page
  sanskrit?:   string;            // traditional pose name; warm-ups have none
  breath:      BreathPattern;     // how the breathing guide paces this step
};

// How the breathing guide paces each step:
//   steady / flowing: in 4, out 4 · calming: in 4, out 6 · box: in 4, hold 4, out 4, hold 4
//   hum / ha / ah: in 4, then out 6 with that sound · natural: "Breathe naturally" once
//   fire: rounds of breath of fire (quick nose out-breaths) with rest between, plus a caution
export type BreathPattern = 'steady' | 'flowing' | 'calming' | 'box' | 'natural' | 'fire' | 'hum' | 'ha' | 'ah';

export type SessionLevel = 'pause' | 'flow' | 'journey';

export interface PracticeSession {
  level:   SessionLevel;
  name:    LocalizedString;
  minutes: number;
  warmups: SessionStep[];   // may be empty (Pause has no warm-up)
  poses:   SessionStep[];   // in the numbered order of the source files
}

// ─── Chakra Type ─────────────────────────────────────────────────────────────

export interface Chakra {
  number:         1 | 2 | 3 | 4 | 5 | 6 | 7;
  id:             string;                        // non-translated key
  sanskritName:   string;                        // non-translated
  frequency:      number;                        // Solfeggio tone in Hz (played during the practice)
  displayName:    LocalizedString;
  colorToken:     keyof typeof chakraColors;     // references design token, no hardcoded hex
  mantra:         string;                        // non-translated
  element:        LocalizedString;
  energy:         LocalizedString;
  shortStatement: LocalizedString;               // "I AM", "I FEEL", etc.
  descriptor:     LocalizedString;               // italic poetic line
  affirmation:    LocalizedString;
  influences:     LocalizedList;
  whenActive:     LocalizedList;
  whenBlocked:    LocalizedList;
  pranaEnergy:    PranaEnergy;
  journalPrompt:  LocalizedString;
  practices:      LocalizedList;
  asanas:         LocalizedList;
  pranayama:      LocalizedList;
  foods:          LocalizedList;
  blockedSummary:  LocalizedString;
  balancedSummary: LocalizedString;
  carryItWithYou?: { title: LocalizedString; tips: LocalizedList }; // closing page after a practice
  sessions?:       PracticeSession[];            // Pause / Flow / Journey; filled per chakra as ready
}

// ─── Session Data (all seven chakras) ──────────────────────────────────────────
// Source: Drive "PraNadi" folder → "Naming and pose" docs. Numbers match the
// illustration file names, and sessions always run in numbered order.

// Traditional (Sanskrit) names, by step key. Warm-ups have none.
const sanskritNames: Record<string, string> = {
  root_pose1: 'Tadasana', root_pose2: 'Urdhva Hastasana', root_pose3: 'Vrksasana',
  root_pose4: 'Virabhadrasana I', root_pose5: 'Virabhadrasana II', root_pose6: 'Utkata Konasana',
  root_pose7: 'Utkatasana', root_pose8: 'Padangusthasana', root_pose9: 'Sukhasana',
  root_pose10: 'Baddha Konasana', root_pose11: 'Dandasana', root_pose12: 'Malasana',
  root_pose13: 'Anjaneyasana', root_pose14: 'Balasana', root_pose15: 'Marjaryasana–Bitilasana',
  root_pose16: 'Ardha Matsyendrasana', root_pose17: 'Bhujangasana', root_pose18: 'Setu Bandha Sarvangasana',
  root_pose19: 'Apanasana', root_pose20: 'Viparita Karani', root_pose21: 'Savasana',
  sacral_pose1: 'Tadasana', sacral_pose2: 'Uttanasana', sacral_pose3: 'Prasarita Padottanasana',
  sacral_pose4: 'Utkata Konasana', sacral_pose5: 'Virabhadrasana II', sacral_pose6: 'Trikonasana',
  sacral_pose7: 'Adho Mukha Svanasana', sacral_pose8: 'Anjaneyasana', sacral_pose9: 'Utthan Pristhasana',
  sacral_pose10: 'Eka Pada Rajakapotasana', sacral_pose11: 'Baddha Konasana', sacral_pose12: 'Supta Baddha Konasana',
  sacral_pose13: 'Ananda Balasana', sacral_pose14: 'Marjaryasana–Bitilasana', sacral_pose15: 'Supta Matsyendrasana',
  sacral_pose16: 'Setu Bandha Sarvangasana', sacral_pose17: 'Apanasana', sacral_pose18: 'Savasana',
  solar_pose1: 'Tadasana', solar_pose2: 'Virabhadrasana I', solar_pose3: 'Virabhadrasana II',
  solar_pose4: 'Virabhadrasana III', solar_pose5: 'Utkatasana', solar_pose6: 'Ardha Chandrasana',
  solar_pose7: 'Phalakasana', solar_pose8: 'Navasana', solar_pose9: 'Vasisthasana',
  solar_pose10: 'Ardha Matsyendrasana', solar_pose11: 'Bhujangasana', solar_pose12: 'Salamba Bhujangasana',
  solar_pose13: 'Setu Bandha Sarvangasana', solar_pose14: 'Balasana', solar_pose15: 'Apanasana',
  solar_pose16: 'Savasana',
  heart_pose1: 'Marjaryasana–Bitilasana', heart_pose2: 'Salamba Bhujangasana', heart_pose3: 'Bhujangasana',
  heart_pose4: 'Uttana Shishosana', heart_pose5: 'Setu Bandha Sarvangasana', heart_pose6: 'Ustrasana',
  heart_pose7: 'Matsyasana', heart_pose8: 'Salamba Matsyasana', heart_pose9: 'Ardha Bhujangasana',
  heart_pose10: 'Supta Baddha Konasana', heart_pose11: 'Virabhadrasana I', heart_pose12: 'Baddha Virabhadrasana',
  heart_pose13: 'Adho Mukha Svanasana', heart_pose14: 'Vasisthasana', heart_pose15: 'Vrksasana',
  heart_pose16: 'Balasana', heart_pose17: 'Sukhasana', heart_pose18: 'Garudasana (arms)',
  heart_pose19: 'Savasana', heart_pose20: 'Viparita Karani',
  throat_pose1: 'Simhasana', throat_pose2: 'Matsyasana', throat_pose3: 'Salamba Matsyasana',
  throat_pose4: 'Setu Bandha Sarvangasana', throat_pose5: 'Ustrasana', throat_pose6: 'Bhujangasana',
  throat_pose7: 'Sasangasana', throat_pose8: 'Phalakasana', throat_pose9: 'Balasana',
  throat_pose10: 'Marjaryasana–Bitilasana', throat_pose11: 'Sukhasana', throat_pose12: 'Salamba Bhujangasana',
  throat_pose13: 'Adho Mukha Svanasana', throat_pose14: 'Supta Baddha Konasana', throat_pose15: 'Supta Matsyendrasana',
  throat_pose16: 'Savasana', throat_pose17: 'Sukhasana', throat_pose18: 'Virabhadrasana II',
  throat_pose19: 'Viparita Karani', throat_pose20: 'Baddha Konasana',
  thirdeye_pose1: 'Balasana', thirdeye_pose2: 'Adho Mukha Svanasana', thirdeye_pose3: 'Ardha Pincha Mayurasana',
  thirdeye_pose4: 'Uttanasana', thirdeye_pose5: 'Prasarita Padottanasana', thirdeye_pose6: 'Paschimottanasana',
  thirdeye_pose7: 'Janu Sirsasana', thirdeye_pose8: 'Baddha Konasana', thirdeye_pose9: 'Sasangasana',
  thirdeye_pose10: 'Viparita Karani', thirdeye_pose11: 'Sukhasana', thirdeye_pose12: 'Makara Adho Mukha Svanasana',
  thirdeye_pose13: 'Savasana', thirdeye_pose14: 'Garudasana', thirdeye_pose15: 'Vrksasana',
  thirdeye_pose16: 'Ananda Balasana', thirdeye_pose17: 'Supta Matsyendrasana', thirdeye_pose18: 'Marjaryasana–Bitilasana',
  thirdeye_pose19: 'Supta Baddha Konasana', thirdeye_pose20: 'Sukhasana',
  crown_pose1: 'Padmasana / Sukhasana', crown_pose2: 'Balasana', crown_pose3: 'Sasangasana',
  crown_pose4: 'Adho Mukha Svanasana', crown_pose5: 'Ardha Pincha Mayurasana', crown_pose6: 'Viparita Karani',
  crown_pose7: 'Savasana', crown_pose8: 'Uttanasana', crown_pose9: 'Urdhva Hastasana',
  crown_pose10: 'Vrksasana', crown_pose11: 'Ardha Padmasana', crown_pose12: 'Sukhasana',
  crown_pose13: 'Supta Baddha Konasana', crown_pose14: 'Salamba Bhujangasana', crown_pose15: 'Salamba Setu Bandha Sarvangasana',
  crown_pose16: 'Apanasana', crown_pose17: 'Baddha Konasana', crown_pose18: 'Dandasana',
  crown_pose19: 'Marjaryasana–Bitilasana', crown_pose20: 'Sukhasana',
};

// Breathing pattern by step key; anything not listed is 'steady' (strong held poses).
// Reviewed in "PraNadi breathing patterns - review.docx" (Dec 2026).
const keysAs = (pattern: BreathPattern, keys: string[]) => keys.map((k) => [k, pattern] as const);
const breathPatterns: Record<string, BreathPattern> = Object.fromEntries([
  ...keysAs('flowing', [
    'root_warmup1', 'root_warmup3', 'root_warmup4', 'root_warmup5', 'root_warmup6', 'root_pose2',
    'root_pose15', 'sacral_warmup1', 'sacral_warmup2', 'sacral_warmup3', 'sacral_warmup4',
    'sacral_warmup5', 'sacral_warmup6', 'sacral_warmup7', 'sacral_warmup8', 'sacral_pose14',
    'sacral_pose16', 'sacral_pose17', 'solar_warmup1', 'solar_warmup2', 'solar_warmup3',
    'solar_warmup4', 'solar_warmup5', 'solar_warmup6', 'solar_warmup7', 'heart_warmup1',
    'heart_warmup2', 'heart_warmup3', 'heart_warmup5', 'heart_warmup6', 'heart_warmup7',
    'heart_pose1', 'throat_warmup1', 'throat_warmup3', 'throat_warmup7', 'throat_pose10',
    'thirdeye_pose18', 'crown_warmup3', 'crown_warmup4', 'crown_warmup5', 'crown_pose9',
    'crown_pose19',
  ]),
  ...keysAs('calming', [
    'root_warmup7', 'root_warmup8', 'root_pose8', 'root_pose10', 'root_pose14', 'root_pose16',
    'root_pose19', 'root_pose20', 'sacral_pose2', 'sacral_pose3', 'sacral_pose10', 'sacral_pose11',
    'sacral_pose12', 'sacral_pose13', 'sacral_pose15', 'solar_pose10', 'solar_pose12',
    'solar_pose14', 'solar_pose15', 'heart_warmup4', 'heart_warmup8', 'heart_pose2', 'heart_pose4',
    'heart_pose8', 'heart_pose10', 'heart_pose16', 'heart_pose20', 'throat_warmup6', 'throat_pose3',
    'throat_pose7', 'throat_pose9', 'throat_pose11', 'throat_pose12', 'throat_pose14',
    'throat_pose15', 'throat_pose19', 'thirdeye_warmup8', 'thirdeye_pose1', 'thirdeye_pose4',
    'thirdeye_pose5', 'thirdeye_pose6', 'thirdeye_pose7', 'thirdeye_pose8', 'thirdeye_pose9',
    'thirdeye_pose10', 'thirdeye_pose16', 'thirdeye_pose17', 'thirdeye_pose19', 'crown_pose2',
    'crown_pose3', 'crown_pose6', 'crown_pose8', 'crown_pose13', 'crown_pose14', 'crown_pose15',
    'crown_pose16', 'crown_pose17',
  ]),
  ...keysAs('box', [
    'root_pose9', 'heart_pose17', 'thirdeye_warmup7', 'thirdeye_pose11', 'thirdeye_pose20',
    'crown_warmup1', 'crown_warmup7', 'crown_warmup8', 'crown_pose1', 'crown_pose11',
    'crown_pose12', 'crown_pose20',
  ]),
  ...keysAs('natural', [
    'root_warmup2', 'root_pose21', 'sacral_pose18', 'solar_pose16', 'heart_pose19',
    'throat_warmup2', 'throat_warmup4', 'throat_pose16', 'thirdeye_warmup1', 'thirdeye_warmup2',
    'thirdeye_warmup3', 'thirdeye_warmup4', 'thirdeye_warmup5', 'thirdeye_warmup6',
    'thirdeye_pose13', 'crown_warmup2', 'crown_warmup6', 'crown_pose7',
  ]),
  ...keysAs('fire', [
    'solar_warmup8',
  ]),
  ...keysAs('hum', [
    'throat_warmup5', 'throat_pose17', 'throat_pose20',
  ]),
  ...keysAs('ha', [
    'throat_warmup8', 'throat_pose1',
  ]),
  ...keysAs('ah', [
    'throat_pose18',
  ]),
]);

const step = (key: string, en: string, description: string): SessionStep => ({
  key,
  name: { en, es: '' },
  description: { en: description, es: '' },
  sanskrit: sanskritNames[key],
  breath: breathPatterns[key] ?? 'steady',
});
const pick = (list: SessionStep[], numbers: number[]): SessionStep[] => numbers.map((n) => list[n - 1]);

const rootWarmups: SessionStep[] = [
  step('root_warmup1', 'Ankle rolls',
    'Sit comfortably and lift one foot. Slowly draw big circles with your toes, five times each way, then switch feet.'),
  step('root_warmup2', 'Toe spreading',
    'Stand tall on bare feet. Spread your toes wide, press them into the floor, then relax. Feel the ground under all ten toes.'),
  step('root_warmup3', 'Calf rocks',
    'Rise slowly onto the balls of your feet, then lower your heels back down. Rock gently up and down, breathing evenly. Rest a hand on a wall if you need balance.'),
  step('root_warmup4', 'Standing forward fold sway',
    'Stand with your feet hip-width apart and fold forward with soft knees. Let your head and arms hang heavy and sway gently from side to side.'),
  step('root_warmup5', 'Hip circles standing',
    'Place your hands on your hips and draw slow, wide circles with your pelvis. Circle in one direction, then reverse.'),
  step('root_warmup6', 'Cat-cow on hands and knees',
    'On hands and knees, inhale as you lift your chest and tailbone, then exhale as you round your spine. Move slowly with your breath.'),
  step('root_warmup7', 'Knee-to-chest hugs',
    'Lie on your back and hug one knee toward your chest, then the other. Breathe deeply and let your lower back soften.'),
  step('root_warmup8', 'Hip flexor opener kneeling',
    'Kneel on one knee with the other foot forward. Gently shift your weight forward until you feel a stretch at the front of the back hip. Switch sides.'),
];

const rootPoses: SessionStep[] = [
  step('root_pose1', 'Mountain pose',
    'Stand with your feet together or hip-width apart, weight even across both feet. Lengthen your spine, relax your shoulders and let your arms rest at your sides. Breathe slowly and feel rooted.'),
  step('root_pose2', 'Mountain with arms up',
    'From Mountain, sweep your arms overhead with your palms facing each other. Reach up through your fingertips while your feet stay firmly grounded.'),
  step('root_pose3', 'Tree pose',
    'Shift your weight onto one foot and place the other foot on your calf or inner thigh, never on the knee. Bring your hands together at your chest and rest your gaze on one still point. Switch sides.'),
  step('root_pose4', 'Warrior I',
    'Step one foot back, bend the front knee over the ankle and reach both arms overhead. Turn your hips toward the front and keep the back foot firm. Switch sides.'),
  step('root_pose5', 'Warrior II',
    'Open your hips and arms to the side, bending the front knee over the ankle. Gaze past your front fingertips and keep your shoulders relaxed. Switch sides.'),
  step('root_pose6', 'Goddess pose',
    'Step your feet wide with toes turned out and bend your knees over your ankles. Raise your arms in a cactus shape and sink your hips. Breathe into the strength of your legs.'),
  step('root_pose7', 'Chair pose',
    'Bend your knees as if sitting back into a chair, with your weight in your heels. Reach your arms up beside your ears and keep your chest lifted.'),
  step('root_pose8', 'Big toe pose',
    'Stand with your feet hip-width apart and fold forward, holding your big toes with your fingers. Keep your knees soft and let your head hang. Lengthen your spine as you inhale.'),
  step('root_pose9', 'Easy seat',
    'Sit cross-legged, using a cushion under your hips if that feels better. Rest your hands on your knees, lengthen your spine and soften your face.'),
  step('root_pose10', 'Bound angle',
    'Sit with the soles of your feet together and let your knees fall open. Hold your feet or ankles, sit tall and let your hips soften with each breath.'),
  step('root_pose11', 'Staff pose',
    'Sit with your legs stretched out in front of you and your feet flexed. Press your hands into the floor beside you and lengthen up through your spine.'),
  step('root_pose12', 'Garland pose',
    'Squat low with your feet wide and toes turned slightly out. Bring your palms together at your chest and press your elbows gently into your knees. Place a folded blanket under your heels if they lift.'),
  step('root_pose13', 'Low lunge',
    'Step one foot forward and lower the back knee to the floor. Rest your hands on your front knee and sink your hips gently forward. Switch sides.'),
  step('root_pose14', 'Child\'s pose',
    'Kneel and sit back toward your heels, then fold forward with your forehead on the floor and arms stretched ahead. Breathe into your back.'),
  step('root_pose15', 'Cat-Cow',
    'On hands and knees, arch your back as you inhale, then round it as you exhale. Move slowly with each breath.'),
  step('root_pose16', 'Half lord of the fishes',
    'Sit tall, bend one knee and cross it over the other leg. Twist gently toward the bent knee, lengthening on each inhale and turning a little more on each exhale. Switch sides.'),
  step('root_pose17', 'Cobra',
    'Lie on your belly with your hands under your shoulders. Press gently to lift your chest, keeping your elbows bent, shoulders soft and hips on the floor.'),
  step('root_pose18', 'Bridge',
    'Lie on your back with your knees bent and feet hip-width apart. Press into your feet and lift your hips, keeping your arms along the floor. Lower down slowly.'),
  step('root_pose19', 'Knees-to-chest',
    'Lie on your back and hug both knees to your chest. Rock gently if it feels good and breathe deeply.'),
  step('root_pose20', 'Legs up the wall',
    'Lie on your back with your hips close to a wall and your legs resting up the wall. Let your arms fall open and relax your whole body.'),
  step('root_pose21', 'Savasana',
    'Lie on your back with your legs relaxed and arms by your sides, palms up. Close your eyes, let your breath be natural and rest completely.'),
];

const sacralWarmups: SessionStep[] = [
  step('sacral_warmup1', 'Pelvic tilts on the floor',
    'Lie on your back with your knees bent. Gently tilt your pelvis to flatten your lower back into the floor, then release it away. Move slowly with your breath.'),
  step('sacral_warmup2', 'Hip circles on hands and knees',
    'On hands and knees, draw slow, wide circles with your hips. Circle in one direction, then the other.'),
  step('sacral_warmup3', 'Windshield wiper legs',
    'Lie on your back with your knees bent, feet wide and arms out to the sides. Let both knees sway slowly from side to side.'),
  step('sacral_warmup4', 'Standing side bends',
    'Stand with your feet hip-width apart and reach one arm overhead, bending gently to the opposite side. Keep both feet grounded. Switch sides.'),
  step('sacral_warmup5', 'Cat-cow with hip sway',
    'On hands and knees, move through cat and cow, letting your hips sway softly from side to side as you go.'),
  step('sacral_warmup6', 'Standing hip opener, knee hug',
    'Stand on one leg, holding a wall if you need to. Hug the other knee toward your chest and hold it gently. Switch sides.'),
  step('sacral_warmup7', 'Standing hip opener, knee out',
    'Stand on one leg and lift the other knee, turning it out to the side and supporting it with your hand. Stay tall through your spine. Switch sides.'),
  step('sacral_warmup8', 'Knees-to-chest with sway',
    'Lie on your back and hug your knees to your chest. Rock gently from side to side, massaging your lower back.'),
];

const sacralPoses: SessionStep[] = [
  step('sacral_pose1', 'Mountain pose',
    'Stand with your feet together or hip-width apart, weight even across both feet. Let your breath settle into your lower belly and relax your shoulders.'),
  step('sacral_pose2', 'Standing forward fold',
    'Hinge at your hips and fold forward with soft knees. Let your head and arms hang, or rest your hands on the floor.'),
  step('sacral_pose3', 'Wide-legged forward fold',
    'Step your feet wide apart and fold forward from your hips, bringing your hands to the floor. Keep your knees soft and your spine long.'),
  step('sacral_pose4', 'Goddess pose',
    'Step your feet wide, turn your toes out and bend your knees over your ankles. Open your arms and sink your hips, feeling your pelvis open.'),
  step('sacral_pose5', 'Warrior II',
    'Open your hips and arms to the side, bending the front knee over the ankle. Gaze past your front fingertips and keep your shoulders relaxed. Switch sides.'),
  step('sacral_pose6', 'Triangle pose',
    'Step your feet wide, extend your front leg and reach your front hand toward your shin or a block. Open your chest and reach your top arm up. Switch sides.'),
  step('sacral_pose7', 'Downward-facing dog',
    'From hands and knees, lift your hips up and back into an upside-down V. Press into your hands, spread your fingers and let your head hang. Bend your knees as much as you like.'),
  step('sacral_pose8', 'Low lunge',
    'Step one foot forward, lower the back knee and reach your arms overhead. Sink your hips gently forward. Switch sides.'),
  step('sacral_pose9', 'Lizard pose',
    'From a low lunge, place both hands inside your front foot and let your hips sink. Stay on your back knee or lift it, whichever feels good. Switch sides.'),
  step('sacral_pose10', 'Pigeon pose',
    'Bring one knee forward behind your wrist and extend the other leg back. Lower your hips toward the floor and lengthen your torso. Use a cushion under your hip if needed, and ease out if you feel any knee pain. Switch sides.'),
  step('sacral_pose11', 'Bound angle',
    'Sit with the soles of your feet together and let your knees fall open. Hold your feet or ankles, sit tall and let your hips soften with each breath.'),
  step('sacral_pose12', 'Reclined bound angle',
    'Lie on your back with the soles of your feet together and your knees falling open. Rest your hands on your belly or by your sides and breathe.'),
  step('sacral_pose13', 'Happy baby',
    'Lie on your back, hold the outsides of your feet and draw your knees toward your armpits. Rock gently from side to side.'),
  step('sacral_pose14', 'Cat-Cow with hip movement',
    'On hands and knees, arch and round your spine, moving your hips from side to side as you go.'),
  step('sacral_pose15', 'Supine spinal twist',
    'Lie on your back, hug your knees in and drop them to one side. Extend your arms wide and look the other way. Switch sides.'),
  step('sacral_pose16', 'Bridge with pelvic flow',
    'Lie on your back with your knees bent. Lift your hips and move your pelvis in slow, gentle tilts. Lower down slowly.'),
  step('sacral_pose17', 'Knees-to-chest with sway',
    'Lie on your back and hug your knees to your chest. Rock gently from side to side.'),
  step('sacral_pose18', 'Savasana',
    'Lie on your back with your legs relaxed and arms by your sides, palms up. Close your eyes, let your breath be natural and rest completely.'),
];

const solarWarmups: SessionStep[] = [
  step('solar_warmup1', 'Belly drawing in',
    'Lie on your back with your knees bent and a hand on your belly. Breathe in to let your belly rise, then draw it gently in as you breathe out.'),
  step('solar_warmup2', 'Standing side bends',
    'Stand with your feet hip-width apart. Reach one arm overhead and lean to the opposite side, then switch. Keep your breath smooth.'),
  step('solar_warmup3', 'Seated twists',
    'Sit tall with your legs crossed. Place one hand on your opposite knee and gently twist, looking over your shoulder. Return to centre and switch sides.'),
  step('solar_warmup4', 'Cat-cow with intention',
    'On hands and knees, arch and round your spine slowly. As you move, bring your attention to your belly and the strength you carry there.'),
  step('solar_warmup5', 'Standing torso circles',
    'Stand with your feet wide and hands on your hips. Draw slow, wide circles with your torso, then change direction.'),
  step('solar_warmup6', 'Sun Salutation A',
    'Flow through one round: reach up, fold forward, step back to plank, lower down, lift into cobra, press back to downward dog, then walk forward and rise. Move with your breath.'),
  step('solar_warmup7', 'Heel pushes lying down',
    'Lie on your back with one knee bent. Press the opposite heel away from you, engaging your belly, then switch legs.'),
  step('solar_warmup8', 'Bellows breath gentle',
    'Sit tall with your legs crossed. Breathe in and out through your nose in short, steady pulses, letting your belly move. Keep it gentle and stop if you feel dizzy.'),
];

const solarPoses: SessionStep[] = [
  step('solar_pose1', 'Mountain pose',
    'Stand tall with your feet together and arms by your sides. Ground through your feet, lengthen your spine and breathe steadily.'),
  step('solar_pose2', 'Warrior I',
    'Step one foot back, bend your front knee and square your hips forward. Reach your arms overhead and lift your chest.'),
  step('solar_pose3', 'Warrior II',
    'Open your hips to the side, bend your front knee and stretch your arms wide. Gaze over your front hand and stay strong through your legs.'),
  step('solar_pose4', 'Warrior III',
    'From standing, hinge forward and lift one leg behind you until your body forms a line. Reach your arms forward and find your balance.'),
  step('solar_pose5', 'Chair pose',
    'Bend your knees as if sitting back into a chair. Reach your arms overhead and keep your chest lifted and weight in your heels.'),
  step('solar_pose6', 'Half moon pose',
    'From a standing side bend, place one hand on the floor or a block and lift the opposite leg. Open your chest and extend your top arm upward.'),
  step('solar_pose7', 'Plank pose',
    'Place your hands under your shoulders and extend your legs behind you in one long line. Draw your belly in and hold steady.'),
  step('solar_pose8', 'Boat pose',
    'Sit with your knees bent, lean back slightly and lift your feet. Extend your arms forward and keep your chest open and spine long.'),
  step('solar_pose9', 'Side plank',
    'From plank, turn onto the edge of one foot and stack your feet. Lift your top arm to the sky and press your hips up.'),
  step('solar_pose10', 'Half lord of the fishes',
    'Sit tall with one foot crossed over the opposite knee. Twist toward the bent knee, using your hand on the floor behind you to lengthen your spine.'),
  step('solar_pose11', 'Cobra',
    'Lie on your belly with your hands beneath your shoulders. Press into your hands and lift your chest, keeping your shoulders away from your ears.'),
  step('solar_pose12', 'Sphinx pose',
    'Lie on your belly and prop yourself up on your forearms, elbows under your shoulders. Lift your chest and breathe into your belly.'),
  step('solar_pose13', 'Bridge',
    'Lie on your back with your knees bent and feet hip-width apart. Press into your feet and lift your hips, then lower down slowly.'),
  step('solar_pose14', "Child's pose",
    'Kneel and sit back toward your heels, then fold forward with your arms stretched out in front. Rest your forehead down and breathe.'),
  step('solar_pose15', 'Knees-to-chest',
    'Lie on your back and hug both knees into your chest. Rest and breathe, letting your belly soften.'),
  step('solar_pose16', 'Savasana',
    'Lie on your back with your legs relaxed and arms by your sides, palms up. Close your eyes, let your breath be natural and rest completely.'),
];

const heartWarmups: SessionStep[] = [
  step('heart_warmup1', 'Shoulder rolls',
    'Stand or sit tall. Place your fingertips on your shoulders and draw slow circles with your elbows, then change direction.'),
  step('heart_warmup2', 'Chest expansion',
    'Stand tall and open your arms wide as you breathe in, broadening across your chest. Bring them back in as you breathe out.'),
  step('heart_warmup3', 'Arm circles',
    'Stretch your arms out to the sides and draw slow circles, from small to large. Change direction halfway.'),
  step('heart_warmup4', 'Heart-melting breath',
    'Bring your palms together at your chest. Breathe slowly and let your heart soften with each breath out.'),
  step('heart_warmup5', 'Cat-cow with chest emphasis',
    'On hands and knees, arch your spine and lift your chest forward and up, then round your back. Let your heart lead each movement.'),
  step('heart_warmup6', 'Side opening',
    'Stand tall and reach one arm overhead, leaning gently to the side. Open along your ribs and breathe, then switch sides.'),
  step('heart_warmup7', 'Cactus arms',
    'Bend your elbows at shoulder height with your palms facing forward. Draw your shoulder blades together to open your chest, then relax.'),
  step('heart_warmup8', 'Breath of gratitude',
    'Place one hand over the other on your heart. Close your eyes and breathe slowly, bringing to mind something you are thankful for.'),
];

const heartPoses: SessionStep[] = [
  step('heart_pose1', 'Cat-Cow with chest lift',
    'On hands and knees, lift your chest and gaze forward as you breathe in, then round your spine as you breathe out. Let your chest lead the movement.'),
  step('heart_pose2', 'Sphinx pose',
    'Lie on your belly and prop yourself up on your forearms, elbows under your shoulders. Lift your chest and breathe into your heart.'),
  step('heart_pose3', 'Cobra pose',
    'Lie on your belly with your hands beneath your shoulders. Press into your hands and lift your chest, keeping your shoulders away from your ears.'),
  step('heart_pose4', 'Puppy pose',
    'From hands and knees, walk your hands forward and lower your chest toward the floor, hips staying above your knees. Rest your forehead down.'),
  step('heart_pose5', 'Bridge pose',
    'Lie on your back with your knees bent and feet hip-width apart. Press into your feet and lift your hips, opening across your chest.'),
  step('heart_pose6', 'Camel pose',
    'Kneel with your hips over your knees. Place your hands on your lower back or heels and lift your chest up and back. Move gently.'),
  step('heart_pose7', 'Fish pose',
    'Lie on your back with your hands under your hips. Press into your forearms and lift your chest, letting your head rest back gently.'),
  step('heart_pose8', 'Supported fish',
    'Lie back over a block placed under your upper back, arms resting open. Let your chest open and breathe slowly.'),
  step('heart_pose9', 'Low cobra',
    'Lie on your belly and lift your chest just a little, keeping your elbows bent and close. Stay soft and breathe.'),
  step('heart_pose10', 'Reclined bound angle',
    'Lie on your back with the soles of your feet together and your knees falling open. Rest your hands on your heart or by your sides.'),
  step('heart_pose11', 'Warrior I with chest opening',
    'Step one foot back and bend your front knee. Reach your arms up and back, lifting your chest toward the sky.'),
  step('heart_pose12', 'Humble warrior',
    'From Warrior I, clasp your hands behind your back and fold your chest inside your front knee. Let your arms stretch overhead.'),
  step('heart_pose13', 'Downward facing dog',
    'From hands and knees, lift your hips up and back. Press your chest toward your thighs and let your head hang heavy.'),
  step('heart_pose14', 'Side plank with heart lift',
    'From plank, turn onto the edge of one foot and stack your feet. Lift your top arm to the sky and open your chest.'),
  step('heart_pose15', 'Tree with arms open',
    'Stand on one foot with the other foot resting against your standing leg. Open your arms wide and lift your chest.'),
  step('heart_pose16', "Child's pose with extended arms",
    'Kneel and sit back toward your heels. Fold forward with your arms stretched out in front, letting your chest soften toward the floor.'),
  step('heart_pose17', 'Heart-centered seat',
    'Sit comfortably with your legs crossed. Open your arms wide with palms up, lift your chest and breathe into your heart.'),
  step('heart_pose18', 'Eagle arms, seated',
    'Sit tall with your legs crossed. Wrap one arm under the other and bring your palms together, lifting your elbows. Switch sides.'),
  step('heart_pose19', 'Savasana with hand on heart',
    'Lie on your back with your legs relaxed. Rest one hand on your heart, close your eyes and let your breath be natural.'),
  step('heart_pose20', 'Legs up the wall',
    'Lie on your back with your hips close to a wall and your legs resting up against it. Open your arms wide and rest your chest.'),
];

const throatWarmups: SessionStep[] = [
  step('throat_warmup1', 'Slow neck rolls',
    'Sit tall and let your chin drop toward your chest. Slowly roll your head in a half circle from shoulder to shoulder, keeping the movement soft.'),
  step('throat_warmup2', 'Jaw release',
    'Let your mouth fall open and your jaw hang loose. Gently massage the muscles near your ears with your fingertips, then close and relax.'),
  step('throat_warmup3', 'Shoulder shrugs',
    'Breathe in and lift your shoulders up toward your ears. Breathe out and let them drop down heavily. Repeat a few times.'),
  step('throat_warmup4', 'Tongue stretches',
    'Open your mouth and stretch your tongue out and down toward your chin. Hold for a breath, then relax and repeat.'),
  step('throat_warmup5', 'Humming',
    'Close your lips and breathe in through your nose. As you breathe out, hum softly and feel the vibration in your throat and chest.'),
  step('throat_warmup6', 'Side neck stretch',
    'Sit tall and tilt one ear toward your shoulder. Let the opposite shoulder drop away and breathe into the side of your neck, then switch sides.'),
  step('throat_warmup7', 'Chin tucks',
    'Sit tall and gently draw your chin straight back, lengthening the back of your neck. Hold for a breath, then release.'),
  step('throat_warmup8', 'Throat-clearing breath',
    'Breathe in deeply through your nose. Breathe out through your mouth with a soft "ha" sound, letting your throat feel open and clear.'),
];

const throatPoses: SessionStep[] = [
  step('throat_pose1', "Lion's breath",
    'Kneel and rest your hands on your knees. Breathe in through your nose, then open your mouth wide, stick out your tongue and breathe out with a strong "ha".'),
  step('throat_pose2', 'Fish pose',
    'Lie on your back with your hands under your hips. Press into your forearms and lift your chest, letting your head rest back gently.'),
  step('throat_pose3', 'Supported fish',
    'Lie back over a block placed under your upper back, arms resting open. Let your throat and chest open and breathe slowly.'),
  step('throat_pose4', 'Bridge with throat focus',
    'Lie on your back with your knees bent and feet hip-width apart. Lift your hips and draw your chest toward your chin, keeping your neck still.'),
  step('throat_pose5', 'Camel pose',
    'Kneel with your hips over your knees. Place your hands on your lower back or heels and lift your chest up and back. Move gently.'),
  step('throat_pose6', 'Cobra with throat opening',
    'Lie on your belly with your hands beneath your shoulders. Lift your chest and gently lengthen the front of your throat as you gaze slightly up.'),
  step('throat_pose7', 'Rabbit pose',
    'From kneeling, hold your heels and round forward until the crown of your head rests on the floor. Lift your hips gently and breathe into your neck.'),
  step('throat_pose8', 'Plank with chin tuck',
    'Come into plank with your hands under your shoulders and your body in one line. Draw your chin slightly back to keep your neck long.'),
  step('throat_pose9', "Child's pose with throat release",
    'Kneel and sit back toward your heels. Fold forward and rest your forehead down, letting your throat and jaw soften.'),
  step('throat_pose10', 'Cat-cow with full neck movement',
    'On hands and knees, lift your chest and gaze up as you breathe in, then round your spine and drop your chin as you breathe out.'),
  step('throat_pose11', 'Seated neck stretch',
    'Sit comfortably with your legs crossed. Rest one hand on your head and gently tilt your ear toward your shoulder, then switch sides.'),
  step('throat_pose12', 'Sphinx with throat focus',
    'Lie on your belly and prop yourself up on your forearms, elbows under your shoulders. Lift your chest and breathe into your throat.'),
  step('throat_pose13', 'Downward dog with neck release',
    'From hands and knees, lift your hips up and back. Let your head hang heavy and gently nod or shake it to release your neck.'),
  step('throat_pose14', 'Reclined bound angle with throat support',
    'Lie on your back with the soles of your feet together and your knees falling open. Place a small roll under your neck and rest.'),
  step('throat_pose15', 'Supine twist with neck',
    'Lie on your back and let your bent knees fall to one side. Turn your head the other way and breathe, then switch sides.'),
  step('throat_pose16', 'Savasana with neck support',
    'Lie on your back with a small roll under your neck and your legs relaxed. Close your eyes and let your breath be natural.'),
  step('throat_pose17', 'Seated humming meditation',
    'Sit comfortably and close your eyes. Breathe in through your nose and hum softly as you breathe out, feeling the sound in your throat.'),
  step('throat_pose18', 'Warrior II with voice',
    'Step your feet wide, bend your front knee and stretch your arms out. Breathe in, then let out a long, steady sound as you breathe out.'),
  step('throat_pose19', 'Legs up the wall with throat focus',
    'Lie on your back with your hips close to a wall and your legs resting up against it. Soften your throat and breathe slowly.'),
  step('throat_pose20', 'Seated butterfly with humming',
    'Sit with the soles of your feet together and your knees falling open. Sit tall and hum gently as you breathe out.'),
];

const thirdEyeWarmups: SessionStep[] = [
  step('thirdeye_warmup1', 'Eye circles',
    'Sit tall and keep your head still. Slowly move your eyes in a wide circle, a few times each way, then close them and rest.'),
  step('thirdeye_warmup2', 'Forehead massage',
    'Place your fingertips at the center of your forehead. Make small, slow circles, moving out toward your temples.'),
  step('thirdeye_warmup3', 'Palming',
    'Rub your palms together until they feel warm. Cup them gently over your closed eyes and rest in the darkness for a few breaths.'),
  step('thirdeye_warmup4', 'Soft gaze focus',
    'Choose a point in front of you and rest your eyes on it softly, without straining. Let your breath slow down.'),
  step('thirdeye_warmup5', 'Temple tapping',
    'Use your fingertips to tap lightly and slowly on your temples. Keep your jaw and forehead relaxed.'),
  step('thirdeye_warmup6', 'Eyebrow press',
    'Place your thumbs under the inner edges of your eyebrows. Press gently for a few breaths, then release.'),
  step('thirdeye_warmup7', 'Trataka preparation',
    'Sit comfortably and place a small object or candle at eye level in front of you. Settle your posture and soften your gaze toward it.'),
  step('thirdeye_warmup8', 'Brow drop breath',
    'Close your eyes and breathe in. As you breathe out, let the space between your eyebrows soften and drop.'),
];

const thirdEyePoses: SessionStep[] = [
  step('thirdeye_pose1', "Child's pose with forehead on block",
    'Kneel and sit back toward your heels. Fold forward and rest your forehead on a block, so the point between your eyebrows is gently supported.'),
  step('thirdeye_pose2', 'Downward dog',
    'From hands and knees, lift your hips up and back. Press your hands into the floor and let your head hang heavy.'),
  step('thirdeye_pose3', 'Dolphin pose',
    'From hands and knees, lower onto your forearms. Lift your hips up and back and let your head hang between your arms.'),
  step('thirdeye_pose4', 'Standing forward fold',
    'Stand with your feet hip-width apart and fold forward from your hips. Bend your knees as much as you need and let your head hang.'),
  step('thirdeye_pose5', 'Wide-legged forward fold with head down',
    'Step your feet wide apart and fold forward, placing your hands on the floor. Let the top of your head move toward the ground.'),
  step('thirdeye_pose6', 'Seated forward fold',
    'Sit with your legs stretched out in front. Lengthen your spine, then fold forward over your legs and let your forehead soften down.'),
  step('thirdeye_pose7', 'Head to knee pose',
    'Sit with one leg stretched out and the other foot against your inner thigh. Fold forward over the straight leg, then switch sides.'),
  step('thirdeye_pose8', 'Butterfly forward fold',
    'Sit with the soles of your feet together and your knees falling open. Fold forward gently and let your forehead move toward your feet.'),
  step('thirdeye_pose9', 'Rabbit pose',
    'From kneeling, hold your heels and round forward until the crown of your head rests on the floor. Lift your hips gently and breathe.'),
  step('thirdeye_pose10', 'Legs up the wall',
    'Lie on your back with your hips close to a wall and your legs resting up against it. Close your eyes and rest.'),
  step('thirdeye_pose11', 'Meditation seat with third eye focus',
    'Sit comfortably with your eyes closed. Bring your attention to the point between your eyebrows and breathe slowly.'),
  step('thirdeye_pose12', 'Forearm plank',
    'Lower onto your forearms with your elbows under your shoulders. Step your feet back and hold your body in one steady line.'),
  step('thirdeye_pose13', 'Savasana with eye pillow',
    'Lie on your back with your legs relaxed. Rest a soft eye pillow or folded cloth over your eyes and let your breath be natural.'),
  step('thirdeye_pose14', 'Eagle pose',
    'Bend your knees and wrap one leg over the other, then wrap one arm under the other. Focus your gaze on one point, then switch sides.'),
  step('thirdeye_pose15', 'Tree pose with steady gaze',
    'Stand on one foot with the other foot resting against your standing leg. Fix your gaze on one still point, then switch sides.'),
  step('thirdeye_pose16', 'Happy baby with eye softening',
    'Lie on your back and hold the outer edges of your feet, knees bent toward your armpits. Close your eyes and soften your face.'),
  step('thirdeye_pose17', 'Supine twist with eyes closed',
    'Lie on your back and let your bent knees fall to one side. Close your eyes and breathe, then switch sides.'),
  step('thirdeye_pose18', 'Cat-cow with eye softening',
    'On hands and knees, arch and round your spine with your breath. Keep your eyes soft or closed as you move.'),
  step('thirdeye_pose19', 'Reclined bound angle with eye pillow',
    'Lie on your back with the soles of your feet together and your knees falling open. Rest an eye pillow over your eyes.'),
  step('thirdeye_pose20', 'Trataka meditation seat',
    'Sit comfortably and gaze softly at a candle flame or small point in front of you. When your eyes tire, close them and hold the image inside.'),
];

const crownWarmups: SessionStep[] = [
  step('crown_warmup1', 'Crown awareness',
    'Sit tall and close your eyes. Bring your attention to the very top of your head and breathe slowly.'),
  step('crown_warmup2', 'Scalp massage',
    'Place your fingertips on your scalp and make small, slow circles all over your head.'),
  step('crown_warmup3', 'Arms reaching skyward',
    'Stand or sit tall. Breathe in and reach both arms up toward the sky, then breathe out and lower them slowly.'),
  step('crown_warmup4', 'Gentle neck extension',
    'Sit tall and slowly lift your chin, letting your gaze move upward. Keep the back of your neck long, then return to center.'),
  step('crown_warmup5', 'Spinal lengthening breath',
    'Sit tall. As you breathe in, feel your spine growing longer from your tailbone to the top of your head. Breathe out and stay tall.'),
  step('crown_warmup6', 'Crown-to-tailbone scan',
    'Close your eyes and move your attention slowly down your spine, from the top of your head to your tailbone.'),
  step('crown_warmup7', 'Silent sitting',
    'Sit comfortably with your eyes closed. Let go of any effort and simply rest in silence.'),
  step('crown_warmup8', 'Mudra activation',
    'Rest your hands on your knees, palms up, and touch the tip of each index finger to your thumb. Sit quietly and breathe.'),
];

const crownPoses: SessionStep[] = [
  step('crown_pose1', 'Lotus or easy seat in stillness',
    'Sit cross-legged, or in lotus if it is comfortable. Rest your hands on your knees and let your body become still.'),
  step('crown_pose2', "Child's pose",
    'Kneel and sit back toward your heels. Fold forward and rest your forehead on the floor, arms relaxed.'),
  step('crown_pose3', 'Rabbit pose',
    'From kneeling, hold your heels and round forward until the crown of your head rests on the floor. Lift your hips gently and breathe.'),
  step('crown_pose4', 'Downward dog as inversion',
    'From hands and knees, lift your hips up and back. Let your head hang below your heart and rest there for a few breaths.'),
  step('crown_pose5', 'Dolphin pose',
    'From hands and knees, lower onto your forearms. Lift your hips up and back and let your head hang between your arms.'),
  step('crown_pose6', 'Legs up the wall',
    'Lie on your back with your hips close to a wall and your legs resting up against it. Close your eyes and rest.'),
  step('crown_pose7', 'Savasana with intention of surrender',
    'Lie on your back with your legs and arms relaxed. Close your eyes and let go completely, giving your weight to the floor.'),
  step('crown_pose8', 'Standing forward fold with crown to floor',
    'Stand with your feet hip-width apart and fold forward from your hips. Bend your knees and let the top of your head point to the floor.'),
  step('crown_pose9', 'Mountain with arms raised',
    'Stand tall with your feet together. Reach both arms up overhead and feel the length from your feet to your fingertips.'),
  step('crown_pose10', 'Tree pose with arms in prayer above head',
    'Stand on one foot with the other foot resting against your standing leg. Bring your palms together above your head, then switch sides.'),
  step('crown_pose11', 'Half lotus meditation',
    'Sit with one foot resting on the opposite thigh, if comfortable. Rest your hands on your knees, close your eyes and breathe.'),
  step('crown_pose12', 'Easy seat with hands on crown',
    'Sit cross-legged and rest your hands gently on the top of your head. Close your eyes and breathe into the crown.'),
  step('crown_pose13', 'Reclined bound angle with arms overhead',
    'Lie on your back with the soles of your feet together and your knees falling open. Stretch your arms overhead and rest.'),
  step('crown_pose14', 'Sphinx with gaze upward',
    'Lie on your belly and prop yourself up on your forearms. Lift your chest and let your gaze rise gently upward.'),
  step('crown_pose15', 'Supported bridge',
    'Lie on your back with your knees bent. Lift your hips and slide a block under your lower back, then rest your weight on it.'),
  step('crown_pose16', 'Knees to chest in surrender',
    'Lie on your back and hug your knees toward your chest. Let your head rest heavy and breathe slowly.'),
  step('crown_pose17', 'Butterfly with palms upward',
    'Sit with the soles of your feet together and your knees falling open. Rest your hands on your knees, palms facing up.'),
  step('crown_pose18', 'Staff pose with crown lift',
    'Sit with your legs stretched out in front and your hands beside your hips. Sit tall and lift through the top of your head.'),
  step('crown_pose19', 'Cat-cow with crown awareness',
    'On hands and knees, arch and round your spine with your breath. Feel the movement travel all the way to the top of your head.'),
  step('crown_pose20', 'Silent meditation seat extended',
    'Sit comfortably with your eyes closed. Rest in silence for longer than usual, letting your breath and thoughts settle.'),
];

const sessionNames = {
  pause:   { en: 'Pause',   es: '' },
  flow:    { en: 'Flow',    es: '' },
  journey: { en: 'Journey', es: '' },
};

const rootSessions: PracticeSession[] = [
  { level: 'pause',   name: sessionNames.pause,   minutes: 5,  warmups: [],
    poses: pick(rootPoses, [9, 14, 19, 20, 21]) },
  { level: 'flow',    name: sessionNames.flow,    minutes: 20, warmups: pick(rootWarmups, [1, 5, 6]),
    poses: pick(rootPoses, [1, 3, 4, 5, 6, 13, 14, 21]) },
  { level: 'journey', name: sessionNames.journey, minutes: 45, warmups: rootWarmups,
    poses: rootPoses },
];

const sacralSessions: PracticeSession[] = [
  { level: 'pause',   name: sessionNames.pause,   minutes: 5,  warmups: [],
    poses: pick(sacralPoses, [11, 12, 13, 17, 18]) },
  { level: 'flow',    name: sessionNames.flow,    minutes: 20, warmups: pick(sacralWarmups, [1, 2, 5]),
    poses: pick(sacralPoses, [1, 3, 4, 5, 8, 10, 13, 15, 18]) },
  { level: 'journey', name: sessionNames.journey, minutes: 45, warmups: sacralWarmups,
    poses: sacralPoses },
];

const solarSessions: PracticeSession[] = [
  { level: 'pause',   name: sessionNames.pause,   minutes: 5,  warmups: [],
    poses: pick(solarPoses, [12, 13, 14, 15, 16]) },
  { level: 'flow',    name: sessionNames.flow,    minutes: 20, warmups: pick(solarWarmups, [1, 2, 4]),
    poses: pick(solarPoses, [1, 2, 3, 5, 7, 11, 14, 16]) },
  { level: 'journey', name: sessionNames.journey, minutes: 45, warmups: solarWarmups,
    poses: solarPoses },
];

const heartSessions: PracticeSession[] = [
  { level: 'pause',   name: sessionNames.pause,   minutes: 5,  warmups: [],
    poses: pick(heartPoses, [10, 16, 17, 19, 20]) },
  { level: 'flow',    name: sessionNames.flow,    minutes: 20, warmups: pick(heartWarmups, [1, 5, 8]),
    poses: pick(heartPoses, [1, 2, 6, 7, 13, 15, 17, 19]) },
  { level: 'journey', name: sessionNames.journey, minutes: 45, warmups: heartWarmups,
    poses: heartPoses },
];

const throatSessions: PracticeSession[] = [
  { level: 'pause',   name: sessionNames.pause,   minutes: 5,  warmups: [],
    poses: pick(throatPoses, [9, 11, 14, 17, 19]) },
  { level: 'flow',    name: sessionNames.flow,    minutes: 20, warmups: pick(throatWarmups, [1, 2, 5]),
    poses: pick(throatPoses, [1, 2, 4, 5, 10, 13, 18, 20]) },
  { level: 'journey', name: sessionNames.journey, minutes: 45, warmups: throatWarmups,
    poses: throatPoses },
];

const thirdEyeSessions: PracticeSession[] = [
  { level: 'pause',   name: sessionNames.pause,   minutes: 5,  warmups: [],
    poses: pick(thirdEyePoses, [1, 8, 10, 11, 13]) },
  { level: 'flow',    name: sessionNames.flow,    minutes: 20, warmups: pick(thirdEyeWarmups, [1, 3, 8]),
    poses: pick(thirdEyePoses, [2, 3, 4, 7, 11, 14, 15, 20]) },
  { level: 'journey', name: sessionNames.journey, minutes: 45, warmups: thirdEyeWarmups,
    poses: thirdEyePoses },
];

const crownSessions: PracticeSession[] = [
  { level: 'pause',   name: sessionNames.pause,   minutes: 5,  warmups: [],
    poses: pick(crownPoses, [1, 2, 6, 7, 20]) },
  { level: 'flow',    name: sessionNames.flow,    minutes: 20, warmups: pick(crownWarmups, [1, 3, 5]),
    poses: pick(crownPoses, [1, 4, 5, 8, 9, 10, 15, 20]) },
  { level: 'journey', name: sessionNames.journey, minutes: 45, warmups: crownWarmups,
    poses: crownPoses },
];

// ─── Chakra Data ─────────────────────────────────────────────────────────────
// Source: "Journey Through the Chakras — Energetic Guide for Inner Balance"
//         by Manuela Tabares & Valeria Martín.
//
// "en" slots: filled with official English content from the guide.
// "es" slots: empty — to be filled in a future translation pass.

export const chakras: Chakra[] = [
  // ── 1. Root ────────────────────────────────────────────────────────────────
  {
    number:      1,
    id:          'root',
    sanskritName: 'Muladhara',
    frequency:    396,
    displayName:  { en: 'Root Chakra',  es: '' },
    colorToken:   'root',
    mantra:       'LAM',
    element:      { en: 'Earth',      es: '' },
    energy:       { en: 'Masculine',  es: '' },
    shortStatement: { en: 'I AM',     es: '' },
    descriptor:   {
      en: 'The root chakra is about feeling at home in your body and finding a sense of stability, even when life feels uncertain.',
      es: '',
    },
    affirmation:  { en: 'I am safe. I am grounded. I belong.', es: '' },
    influences: {
      en: ['Security', 'Survival', 'Financial stability', 'Home & belonging', 'Trust in life', 'Grounding'],
      es: [],
    },
    whenActive: {
      en: ['Inner sense of safety', 'Presence & calm', 'Trust in life', 'Connection with the physical body', 'Sustained energy'],
      es: [],
    },
    whenBlocked: {
      en: ['Constant anxiety or fear', 'Financial or emotional insecurity', 'Feeling of not belonging', 'Disconnection from the body', 'Tension in legs or feet', 'Sleep problems'],
      es: [],
    },
    pranaEnergy: {
      low:      { en: 'Uprooting, instability',    es: '' },
      balanced: { en: 'Grounding, solid foundation', es: '' },
      high:     { en: 'Feeling stuck',              es: '' },
    },
    journalPrompt: { en: 'What makes me feel safe?', es: '' },
    practices: {
      en: ['Walking barefoot', 'Gardening', 'Strength training', 'Structured routines', 'Organizing spaces', 'Deep rest'],
      es: [],
    },
    asanas: {
      en: ['Tadasana (Mountain)', 'Virabhadrasana I & II (Warrior 1 & 2)', 'Balasana (Child\'s Pose)', 'Uttanasana (Forward Fold)'],
      es: [],
    },
    pranayama: {
      en: ['Dirgha — Three-part breath'],
      es: [],
    },
    foods: {
      en: ['Ginger', 'Potato', 'Legumes', 'Red foods'],
      es: [],
    },
    blockedSummary:  { en: 'Fears, anxiety, insecurity, financial problems, disconnection from the body, fatigue', es: '' },
    balancedSummary: { en: 'Sense of stability, basic trust, connection with the body, vital energy, grounding', es: '' },
    carryItWithYou: {
      title: { en: 'Root Chakra — Grounding & Stability', es: '' },
      tips: {
        en: [
          'Walk barefoot or tend to your garden.',
          'Create a comforting daily routine.',
          'Organize your surroundings.',
          'Enjoy root vegetables and warming foods.',
          'Allow yourself to rest deeply.',
          'Chant LAM.',
        ],
        es: [],
      },
    },
    sessions: rootSessions,
  },

  // ── 2. Sacral ──────────────────────────────────────────────────────────────
  {
    number:      2,
    id:          'sacral',
    sanskritName: 'Svadhisthana',
    frequency:    417,
    displayName:  { en: 'Sacral Chakra', es: '' },
    colorToken:   'sacral',
    mantra:       'VAM',
    element:      { en: 'Water',     es: '' },
    energy:       { en: 'Feminine',  es: '' },
    shortStatement: { en: 'I FEEL',  es: '' },
    descriptor:   {
      en: 'The sacral chakra is about making room for your emotions, exploring your desires and allowing yourself to enjoy being alive.',
      es: '',
    },
    affirmation:  { en: 'I allow myself to feel and experience joy.', es: '' },
    influences: {
      en: ['Pleasure', 'Creativity', 'Sexuality', 'Emotions', 'Relationships', 'Worthiness', 'Flow in life'],
      es: [],
    },
    whenActive: {
      en: ['Emotional fluidity', 'Spontaneity', 'Connection with pleasure without guilt', 'Expansive creativity', 'Natural sensuality', 'Healthy & open relationships'],
      es: [],
    },
    whenBlocked: {
      en: ['Emotional rigidity', 'Difficulty feeling pleasure', 'Guilt around desire', 'Low creativity', 'Hip or lower back tension', 'Excessive control'],
      es: [],
    },
    pranaEnergy: {
      low:      { en: 'Over-seriousness, skepticism', es: '' },
      balanced: { en: 'Flow with responsibility',     es: '' },
      high:     { en: 'Addictions, Peter Pan',        es: '' },
    },
    journalPrompt: { en: 'What brings me joy?', es: '' },
    practices: {
      en: ['Swimming', 'Conscious baths', 'Free dancing', 'Pelvic movement', 'Painting', 'Writing', 'Creating without structure'],
      es: [],
    },
    asanas: {
      en: ['Utkata Konasana (Goddess)', 'Eka Pada Rajakapotasana (Half Pigeon)', 'Anjaneyasana (Low Lunge)', 'Malasana (Garland Squat)', 'Setu Bandhasana (Bridge)'],
      es: [],
    },
    pranayama: {
      en: ['Chandra — Lunar breath'],
      es: [],
    },
    foods: {
      en: ['Papaya', 'Orange', 'Coconut', 'Watermelon', 'Avocado', 'Nuts', 'Honey', 'Dates'],
      es: [],
    },
    blockedSummary:  { en: 'Guilt, sexual repression, creative blocks, emotional dependency, addictions', es: '' },
    balancedSummary: { en: 'Emotional fluidity, active creativity, body enjoyment, healthy relationships', es: '' },
    carryItWithYou: {
      title: { en: 'Sacral Chakra — Creativity & Pleasure', es: '' },
      tips: {
        en: [
          'Dance freely or go for a swim.',
          'Enjoy a mindful bath.',
          'Paint, write, or create without expectations.',
          'Give yourself permission to feel and enjoy.',
          'Nourish yourself with oranges, papaya, or coconut.',
          'Chant VAM.',
        ],
        es: [],
      },
    },
    sessions: sacralSessions,
  },

  // ── 3. Solar Plexus ────────────────────────────────────────────────────────
  {
    number:      3,
    id:          'solarPlexus',
    sanskritName: 'Manipura',
    frequency:    528,
    displayName:  { en: 'Solar Plexus', es: '' },
    colorToken:   'solarPlexus',
    mantra:       'RAM',
    element:      { en: 'Fire',       es: '' },
    energy:       { en: 'Masculine',  es: '' },
    shortStatement: { en: 'I DO',     es: '' },
    descriptor:   {
      en: 'The solar plexus represents your personal power. It is connected to your confidence, your choices and your ability to shape your own life.',
      es: '',
    },
    affirmation:  { en: 'I trust myself and my ability to take action.', es: '' },
    influences: {
      en: ['Personal power', 'Manifestation', 'Confidence', 'Magnetism', 'Discipline', 'Willpower', 'Healthy boundaries'],
      es: [],
    },
    whenActive: {
      en: ['Self-confidence', 'Clarity in decisions', 'Sustained energy', 'Capacity to act', 'Balanced discipline', 'Natural leadership'],
      es: [],
    },
    whenBlocked: {
      en: ['Low self-esteem', 'Constant self-doubt', 'Procrastination', 'Lack of direction', 'Feeling of powerlessness', 'Fatigue or low energy'],
      es: [],
    },
    pranaEnergy: {
      low:      { en: 'Sedentary lifestyle, insecurity', es: '' },
      balanced: { en: 'Confidence, focus',               es: '' },
      high:     { en: 'Control, rigidity',               es: '' },
    },
    journalPrompt: { en: 'What am I proud of?', es: '' },
    practices: {
      en: ['Activities in the sun', 'HIIT / core exercise', 'Making decisions', 'Challenging yourself', 'Keeping commitments', 'Saying NO', 'Putting yourself first'],
      es: [],
    },
    asanas: {
      en: ['Navasana (Boat)', 'Phalakasana (Plank)', 'Virabhadrasana III (Warrior 3)', 'Spinal twists', 'Utkatasana (Chair)'],
      es: [],
    },
    pranayama: {
      en: ['Kapalabhati (Fire) & Bhastrika'],
      es: [],
    },
    foods: {
      en: ['Pineapple', 'Banana', 'Corn', 'Turmeric', 'Cinnamon', 'Oats', 'Brown rice'],
      es: [],
    },
    blockedSummary:  { en: 'Low self-esteem, need for control, anger, insecurity, passivity or aggressiveness', es: '' },
    balancedSummary: { en: 'Self-confidence, willpower, balanced inner power, self-discipline', es: '' },
    carryItWithYou: {
      title: { en: 'Solar Plexus Chakra — Confidence & Personal Power', es: '' },
      tips: {
        en: [
          'Spend time in the sunshine.',
          'Move your body with intention.',
          'Honor your boundaries and practice saying no.',
          'Keep a promise to yourself.',
          'Enjoy pineapple, turmeric, or cinnamon.',
          'Chant RAM.',
        ],
        es: [],
      },
    },
    sessions: solarSessions,
  },

  // ── 4. Heart ───────────────────────────────────────────────────────────────
  {
    number:      4,
    id:          'heart',
    sanskritName: 'Anahata',
    frequency:    639,
    displayName:  { en: 'Heart Chakra', es: '' },
    colorToken:   'heart',
    mantra:       'YAM',
    element:      { en: 'Air',      es: '' },
    energy:       { en: 'Balance',  es: '' },
    shortStatement: { en: 'I LOVE', es: '' },
    descriptor:   {
      en: 'The heart chakra is about how we love, how we receive love and how we care for ourselves when life hurts.',
      es: '',
    },
    affirmation:  { en: 'I am open to giving and receiving love.', es: '' },
    influences: {
      en: ['Self-love', 'Compassion', 'Forgiveness', 'Empathy', 'Vulnerability', 'Balance of giving & receiving', 'Handling pain'],
      es: [],
    },
    whenActive: {
      en: ['Solid self-love', 'Emotional openness', 'Loving without attachment', 'Balanced relationships', 'Genuine empathy', 'Inner peace'],
      es: [],
    },
    whenBlocked: {
      en: ['Difficulty opening up', 'Fear of being hurt', 'Closing off in relationships', 'Attachment or dependency', 'Tension in chest & shoulders', 'Shallow breathing'],
      es: [],
    },
    pranaEnergy: {
      low:      { en: 'Insensitivity',            es: '' },
      balanced: { en: 'Responsible sensitivity',  es: '' },
      high:     { en: 'Emotional overwhelm',      es: '' },
    },
    journalPrompt: { en: 'What makes me feel loved?', es: '' },
    practices: {
      en: ['Conscious breathing', 'Practicing gratitude', 'Conscious acts of love', 'Self-care', 'Forgiveness work', 'Physical touch'],
      es: [],
    },
    asanas: {
      en: ['Ustrasana (Camel)', 'Bhujangasana (Cobra)', 'Urdhva Mukha Svanasana (Upward Dog)', 'Setu Bandhasana (Bridge)', 'Uttana Shishosana (Puppy Pose)'],
      es: [],
    },
    pranayama: {
      en: ['Nadi Shodhana — Alternate nostril breathing'],
      es: [],
    },
    foods: {
      en: ['Green grapes', 'Green apple', 'Kiwi', 'Green tea', 'Chocolate', 'Peach', 'Yogurt'],
      es: [],
    },
    blockedSummary:  { en: 'Emotional closure, difficulty forgiving, emotional dependency, deep sadness', es: '' },
    balancedSummary: { en: 'Self-love, empathy, compassion, openness to give & receive love, relational harmony', es: '' },
    carryItWithYou: {
      title: { en: 'Heart Chakra — Love & Compassion', es: '' },
      tips: {
        en: [
          'Do something loving for yourself.',
          'Express gratitude and affection.',
          'Practice forgiveness at your own pace.',
          'Give and receive love freely.',
          'Enjoy green fruits or a cup of rose tea.',
          'Chant YAM.',
        ],
        es: [],
      },
    },
    sessions: heartSessions,
  },

  // ── 5. Throat ──────────────────────────────────────────────────────────────
  {
    number:      5,
    id:          'throat',
    sanskritName: 'Vishuddha',
    frequency:    741,
    displayName:  { en: 'Throat Chakra', es: '' },
    colorToken:   'throat',
    mantra:       'HAM',
    element:      { en: 'Ether / Space', es: '' },
    energy:       { en: 'Masculine',     es: '' },
    shortStatement: { en: 'I SPEAK',     es: '' },
    descriptor:   {
      en: 'The throat chakra is connected to your voice, your ability to express who you are and your willingness to be heard.',
      es: '',
    },
    affirmation:  { en: 'I speak my truth with confidence and love.', es: '' },
    influences: {
      en: ['Communication', 'Authenticity', 'Personal expression', 'Truth', 'Conscious listening', 'Verbal creativity', 'Coherence'],
      es: [],
    },
    whenActive: {
      en: ['Clear & honest communication', 'Expressing yourself with confidence', 'Active listening', 'Speaking with authenticity', 'Thought–emotion coherence'],
      es: [],
    },
    whenBlocked: {
      en: ['Difficulty expressing feelings', 'Holding things back out of fear', 'Low or insecure voice', 'Fear of judgment', 'Tension in neck or throat', 'Lump in the throat'],
      es: [],
    },
    pranaEnergy: {
      low:      { en: 'Insecurity & repression',       es: '' },
      balanced: { en: 'Clarity & authenticity',        es: '' },
      high:     { en: 'Impulsiveness, lack of control', es: '' },
    },
    journalPrompt: { en: 'What would I like to say today?', es: '' },
    practices: {
      en: ['Conscious writing', 'Affirmations out loud', 'Intentional silence', 'Active listening', 'Journaling'],
      es: [],
    },
    asanas: {
      en: ['Matsyasana (Fish)', 'Sarvangasana (Shoulderstand)', 'Halasana (Plow)', 'Neck stretches'],
      es: [],
    },
    pranayama: {
      en: ['Ujjayi (Ocean breath) & Lion\'s breath'],
      es: [],
    },
    foods: {
      en: ['Blueberries', 'Blackberries', 'Water', 'Herbal infusions', 'Honey', 'Herbal teas'],
      es: [],
    },
    blockedSummary:  { en: 'Difficulty expressing oneself, fear of judgment, lies, sore throat, creative blocks', es: '' },
    balancedSummary: { en: 'Clear & loving communication, authentic expression, active listening, voice aligned with the soul', es: '' },
    carryItWithYou: {
      title: { en: 'Throat Chakra — Truth & Expression', es: '' },
      tips: {
        en: [
          'Express your feelings honestly.',
          'Sing, hum, or speak affirmations aloud.',
          'Listen to others with presence.',
          'Make space for intentional silence.',
          'Enjoy warm herbal tea with honey.',
          'Chant HAM.',
        ],
        es: [],
      },
    },
    sessions: throatSessions,
  },

  // ── 6. Third Eye ───────────────────────────────────────────────────────────
  {
    number:      6,
    id:          'thirdEye',
    sanskritName: 'Ajna',
    frequency:    852,
    displayName:  { en: 'Third Eye',  es: '' },
    colorToken:   'thirdEye',
    mantra:       'OM / AUM',
    element:      { en: 'Light',     es: '' },
    energy:       { en: 'Feminine',  es: '' },
    shortStatement: { en: 'I SEE',   es: '' },
    descriptor:   {
      en: 'The third eye invites you to look inward, listen to your intuition and become more aware of how you perceive the world.',
      es: '',
    },
    affirmation:  { en: 'I see clearly and trust my inner wisdom.', es: '' },
    influences: {
      en: ['Intuition', 'Inner vision', 'Wisdom', 'Imagination', 'Mental clarity', 'Perception', 'Dreams & vision'],
      es: [],
    },
    whenActive: {
      en: ['Mental clarity & focus', 'Sharp intuition', 'Big-picture perspective', 'Inner wisdom', 'Creative imagination', 'Deep perception'],
      es: [],
    },
    whenBlocked: {
      en: ['Mental confusion', 'Difficulty making decisions', 'Disconnection from intuition', 'Excessive rationalization', 'Headaches', 'Concentration problems'],
      es: [],
    },
    pranaEnergy: {
      low:      { en: 'Disconnection, confusion',           es: '' },
      balanced: { en: 'Balance of reason & intuition',      es: '' },
      high:     { en: 'Excessive fantasy, obsession',       es: '' },
    },
    journalPrompt: { en: 'What is my intuition telling me today?', es: '' },
    practices: {
      en: ['Eyes-closed meditation', 'Guided visualization', 'Intuitive journaling', 'Stargazing at night', 'Reducing screen time', 'Dream journal'],
      es: [],
    },
    asanas: {
      en: ['Balasana (Child\'s Pose)', 'Adho Mukha Svanasana (Downward Dog)', 'Garudasana (Eagle)', 'Paschimottanasana (Seated Forward Fold)'],
      es: [],
    },
    pranayama: {
      en: ['Brahmari — Bee breath'],
      es: [],
    },
    foods: {
      en: ['Blueberries', 'Purple grapes', 'Eggplant', 'Dark chocolate', 'Lavender', 'Peppermint tea', 'Chia seeds'],
      es: [],
    },
    blockedSummary:  { en: 'Spiritual disconnection, existential emptiness, depression, feeling of isolation', es: '' },
    balancedSummary: { en: 'Awakened intuition, inner clarity, active imagination, connection with the soul and dreams', es: '' },
    carryItWithYou: {
      title: { en: 'Third Eye Chakra — Intuition & Clarity', es: '' },
      tips: {
        en: [
          'Take a break from screens.',
          'Write down your dreams.',
          'Observe the night sky.',
          'Listen to your inner wisdom.',
          'Enjoy blueberries, purple grapes, or dark chocolate.',
          'Chant OM.',
        ],
        es: [],
      },
    },
    sessions: thirdEyeSessions,
  },

  // ── 7. Crown ───────────────────────────────────────────────────────────────
  {
    number:      7,
    id:          'crown',
    sanskritName: 'Sahasrara',
    frequency:    963,
    displayName:  { en: 'Crown Chakra',    es: '' },
    colorToken:   'crown',
    mantra:       'OM / AUM',
    element:      { en: 'Pure Consciousness', es: '' },
    energy:       { en: 'Balance',            es: '' },
    shortStatement: { en: 'I UNDERSTAND',    es: '' },
    descriptor:   {
      en: 'The crown chakra invites you to explore your spiritual nature and your connection to something greater than yourself.',
      es: '',
    },
    affirmation:  { en: 'I am connected to something greater than myself.', es: '' },
    influences: {
      en: ['Spirituality', 'Divine connection', 'Life purpose', 'Expanded consciousness', 'Unity', 'Transcendence', 'Deep peace'],
      es: [],
    },
    whenActive: {
      en: ['Peace & wholeness', 'Connection with something greater', 'Clarity of purpose', 'Deep gratitude', 'Acceptance & surrender', 'Universal compassion', 'Full presence'],
      es: [],
    },
    whenBlocked: {
      en: ['Existential emptiness', 'Spiritual disconnection', 'Lack of purpose', 'Extreme cynicism', 'Attachment to the material', 'Deep loneliness', 'Resistance to the unknown'],
      es: [],
    },
    pranaEnergy: {
      low:      { en: 'Disconnection, emptiness', es: '' },
      balanced: { en: 'Grounded connection',      es: '' },
      high:     { en: 'Spiritual bypass',         es: '' },
    },
    journalPrompt: { en: 'When do I feel at peace?', es: '' },
    practices: {
      en: ['Silent meditation', 'Prayer or spiritual connection', 'Contemplating nature', 'Deep gratitude', 'Conscious fasting', 'Releasing control', 'Seva (service)'],
      es: [],
    },
    asanas: {
      en: ['Padmasana (Lotus)', 'Sirsasana (Headstand)', 'Sasangasana (Rabbit Pose)', 'Ardha Padmasana (Half Lotus) with mudra'],
      es: [],
    },
    pranayama: {
      en: ['Conscious breathing in silence, So Hum'],
      es: [],
    },
    foods: {
      en: ['Conscious fasting', 'Pure water', 'Incense (complementary)'],
      es: [],
    },
    // Note: the source guide's blocked/balanced table for Crown appears to reuse
    // Root descriptors (likely a layout artifact). Using the wording confirmed
    // by the content guide notes.
    blockedSummary:  { en: 'Inner peace, wisdom, connection with the All, expanded awareness, trust in the divine path — when blocked: fears, disconnection, emptiness', es: '' },
    balancedSummary: { en: 'Inner peace, wisdom, connection with the All, expanded awareness, trust in the divine path', es: '' },
    carryItWithYou: {
      title: { en: 'Crown Chakra — Spiritual Connection', es: '' },
      tips: {
        en: [
          'Spend a few moments in silence.',
          'Practice prayer or spiritual reflection.',
          'Find wonder in nature.',
          'Release the need to control everything.',
          'Practice gratitude or an act of service.',
          'Chant OM.',
        ],
        es: [],
      },
    },
    sessions: crownSessions,
  },
];
