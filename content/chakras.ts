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
};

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
  qualities?:      LocalizedList;                // three short words shown on the pose screen
  sessions?:       PracticeSession[];            // Pause / Flow / Journey; filled per chakra as ready
}

// ─── Session Data (Root, Sacral, Solar Plexus & Heart) ────────────────────────────────────────────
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
};

const step = (key: string, en: string, description: string): SessionStep => ({
  key,
  name: { en, es: '' },
  description: { en: description, es: '' },
  sanskrit: sanskritNames[key],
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
    displayName:  { en: 'Root Chakra',  es: '' },
    colorToken:   'root',
    mantra:       'LAM',
    element:      { en: 'Earth',      es: '' },
    energy:       { en: 'Masculine',  es: '' },
    shortStatement: { en: 'I AM',     es: '' },
    descriptor:   {
      en: 'The anchor, the foundation. It is your grounding place, where your sense of security in the world is born.',
      es: '',
    },
    affirmation:  { en: 'I am safe. I belong. Life supports me.', es: '' },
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
    journalPrompt: { en: 'What makes me feel safe right now in my life?', es: '' },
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
    qualities: { en: ['Grounding', 'Stability', 'Calm'], es: [] },
    sessions: rootSessions,
  },

  // ── 2. Sacral ──────────────────────────────────────────────────────────────
  {
    number:      2,
    id:          'sacral',
    sanskritName: 'Svadhisthana',
    displayName:  { en: 'Sacral Chakra', es: '' },
    colorToken:   'sacral',
    mantra:       'VAM',
    element:      { en: 'Water',     es: '' },
    energy:       { en: 'Feminine',  es: '' },
    shortStatement: { en: 'I FEEL',  es: '' },
    descriptor: {
      en: 'Your own place, the dwelling of the self. The space where your emotions, pleasure and creativity reside.',
      es: '',
    },
    affirmation: { en: 'I allow myself to feel, flow and enjoy.', es: '' },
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
    journalPrompt: { en: 'What does it mean for me to enjoy without guilt?', es: '' },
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
    qualities: { en: ['Flow', 'Creativity', 'Pleasure'], es: [] },
    sessions: sacralSessions,
  },

  // ── 3. Solar Plexus ────────────────────────────────────────────────────────
  {
    number:      3,
    id:          'solarPlexus',
    sanskritName: 'Manipura',
    displayName:  { en: 'Solar Plexus', es: '' },
    colorToken:   'solarPlexus',
    mantra:       'RAM',
    element:      { en: 'Fire',       es: '' },
    energy:       { en: 'Masculine',  es: '' },
    shortStatement: { en: 'I DO',     es: '' },
    descriptor: {
      en: 'City of jewels. Your inner power, your personal fire and your capacity for action.',
      es: '',
    },
    affirmation: { en: 'I trust myself. I have the power to create and sustain.', es: '' },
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
    journalPrompt: { en: 'Where am I doubting myself when I actually already know the answer?', es: '' },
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
    sessions: solarSessions,
  },

  // ── 4. Heart ───────────────────────────────────────────────────────────────
  {
    number:      4,
    id:          'heart',
    sanskritName: 'Anahata',
    displayName:  { en: 'Heart Chakra', es: '' },
    colorToken:   'heart',
    mantra:       'YAM',
    element:      { en: 'Air',      es: '' },
    energy:       { en: 'Balance',  es: '' },
    shortStatement: { en: 'I LOVE', es: '' },
    descriptor: {
      en: 'The sound of life, connection and unconditional compassion. The bridge between the earthly and the divine.',
      es: '',
    },
    affirmation: { en: 'I give and receive love freely.', es: '' },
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
    journalPrompt: { en: 'Am I giving from love or from need?', es: '' },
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
    sessions: heartSessions,
  },

  // ── 5. Throat ──────────────────────────────────────────────────────────────
  {
    number:      5,
    id:          'throat',
    sanskritName: 'Vishuddha',
    displayName:  { en: 'Throat Chakra', es: '' },
    colorToken:   'throat',
    mantra:       'HAM',
    element:      { en: 'Ether / Space', es: '' },
    energy:       { en: 'Masculine',     es: '' },
    shortStatement: { en: 'I SPEAK',     es: '' },
    descriptor: {
      en: 'Purification. Truth is expressed with clarity and authenticity.',
      es: '',
    },
    affirmation: { en: 'I express my truth with clarity and love.', es: '' },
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
    journalPrompt: { en: 'What am I avoiding saying? Why?', es: '' },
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
  },

  // ── 6. Third Eye ───────────────────────────────────────────────────────────
  {
    number:      6,
    id:          'thirdEye',
    sanskritName: 'Ajna',
    displayName:  { en: 'Third Eye',  es: '' },
    colorToken:   'thirdEye',
    mantra:       'OM / AUM',
    element:      { en: 'Light',     es: '' },
    energy:       { en: 'Feminine',  es: '' },
    shortStatement: { en: 'I SEE',   es: '' },
    descriptor: {
      en: 'To perceive, to know, to command. Center of intuition, inner wisdom and vision beyond the physical.',
      es: '',
    },
    affirmation: { en: 'I trust my intuition. I see clearly beyond the visible.', es: '' },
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
    journalPrompt: { en: 'What do I already know deep down but resist accepting?', es: '' },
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
  },

  // ── 7. Crown ───────────────────────────────────────────────────────────────
  {
    number:      7,
    id:          'crown',
    sanskritName: 'Sahasrara',
    displayName:  { en: 'Crown Chakra',    es: '' },
    colorToken:   'crown',
    mantra:       'OM / AUM',
    element:      { en: 'Pure Consciousness', es: '' },
    energy:       { en: 'Balance',            es: '' },
    shortStatement: { en: 'I UNDERSTAND',    es: '' },
    descriptor: {
      en: 'The thousand-petaled lotus. Connection with the divine, pure consciousness and transcendence.',
      es: '',
    },
    affirmation: { en: 'I am connected to the source. I am part of the whole.', es: '' },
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
    journalPrompt: { en: 'What connects me to something greater than myself?', es: '' },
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
  },
];
