// kind: 'sets' (uses the week's sets × reps), 'carry' (sets × 30 m), 'timed' (duration from the day)
// side: true for one-sided moves, where reps are counted on each side.
const EXERCISES = {
  'chest-press': { name: 'Chest press', muscle: 'Chest, front shoulders, triceps', kind: 'sets', cues: [
    'Back flat against the pad, feet flat on the floor',
    'Handles at mid-chest height, shoulder blades pinched back',
    'Press forward without locking the elbows; exhale as you push',
    'Return slowly over about 2 seconds'] },
  'incline-press': { name: 'Incline press', muscle: 'Upper chest, front shoulders, triceps', kind: 'sets', cues: [
    'Bench at a low incline, shoulder blades pinched into the pad',
    'Lower to the upper chest with elbows about 45° from your body',
    'Press up and slightly back; exhale on the way up',
    'Keep your wrists stacked over your elbows'] },
  'shoulder-press': { name: 'Shoulder press', muscle: 'Shoulders, triceps', kind: 'sets', cues: [
    'Sit tall with your ribs down and core tight',
    'Start with hands at shoulder height, elbows slightly forward',
    'Press straight up; exhale on the way up',
    'Lower under control to ear level'] },
  'pushdown': { name: 'Triceps pushdown', muscle: 'Triceps', kind: 'sets', cues: [
    'Stand tall, elbows pinned to your sides',
    'Only the forearms move: push down until the arms are straight',
    'Exhale on the push, squeeze the triceps at the bottom',
    'Let the hands rise back to chest height slowly'] },
  'dead-bug': { name: 'Dead bug', muscle: 'Deep core', kind: 'sets', side: true, cues: [
    'Lie on your back, arms up, knees bent at 90° over your hips',
    'Press your lower back into the floor and keep it there',
    'Lower one arm overhead and the opposite leg out, slowly',
    'Exhale as you extend, return, then switch sides'] },
  'leg-press': { name: 'Leg press', muscle: 'Quads, glutes', kind: 'sets', cues: [
    'Feet shoulder-width apart in the middle of the plate',
    'Lower until your knees are about 90°; hips stay on the seat',
    'Push through the whole foot and exhale',
    'Do not lock the knees at the top'] },
  'goblet-squat': { name: 'Goblet squat', muscle: 'Quads, glutes, core', kind: 'sets', cues: [
    'Hold one weight against your chest, elbows pointing down',
    'Feet a little wider than the hips, toes slightly out',
    'Sit down between the knees with your chest up',
    'Drive up through the heels and exhale'] },
  'split-squat': { name: 'Split squat', muscle: 'Quads, glutes', kind: 'sets', side: true, cues: [
    'Long stance, front foot flat, back heel raised',
    'Drop the back knee straight down toward the floor',
    'Keep your torso upright and the front knee over the toes',
    'Push up through the front heel and exhale; finish one side, then switch'] },
  'leg-extension': { name: 'Leg extension', muscle: 'Quads', kind: 'sets', cues: [
    'Pad rests on your lower shins, knees in line with the machine pivot',
    'Straighten the legs and exhale, pausing for a second at the top',
    'Lower slowly over about 2 seconds',
    'Do not swing or lift your hips'] },
  'pulldown': { name: 'Lat pulldown', muscle: 'Lats, upper back, biceps', kind: 'sets', cues: [
    'Hands a little wider than the shoulders, thighs under the pad',
    'Lean back slightly and keep your chest tall',
    'Pull the bar to the upper chest by driving the elbows down; exhale',
    'Let the bar rise slowly until your arms are straight'] },
  'seated-row': { name: 'Seated row', muscle: 'Mid-back, lats, biceps', kind: 'sets', cues: [
    'Sit tall with a slight knee bend and a flat back',
    'Pull the handle to your lower ribs and exhale',
    'Squeeze your shoulder blades together for a moment',
    'Let the arms extend slowly without rounding forward'] },
  'one-arm-row': { name: 'One-arm dumbbell row', muscle: 'Lats, mid-back, biceps', kind: 'sets', side: true, cues: [
    'One hand and one knee on the bench, back flat',
    'Let the dumbbell hang, then pull it toward your hip',
    'Elbow travels close to your body; exhale on the pull',
    'Lower with control; finish the reps, then switch sides'] },
  'face-pull': { name: 'Face pull', muscle: 'Rear shoulders, upper back', kind: 'sets', cues: [
    'Cable at about face height, rope in both hands',
    'Pull toward your face, elbows high and wide; exhale',
    'Finish with the hands beside your ears',
    'Return slowly; keep your ribs down'] },
  'curl': { name: 'Biceps curl', muscle: 'Biceps', kind: 'sets', cues: [
    'Stand tall, elbows pinned to your sides',
    'Curl the weight up without swinging; exhale',
    'Squeeze at the top for a moment',
    'Lower slowly until the arm is nearly straight'] },
  'rdl': { name: 'Romanian deadlift', muscle: 'Hamstrings, glutes, lower back', kind: 'sets', cues: [
    'Soft knees, weight held close to your legs',
    'Push the hips straight back and keep your back flat',
    'Lower to mid-shin or until you feel the hamstrings stretch',
    'Drive the hips forward to stand and exhale'] },
  'hip-thrust': { name: 'Hip thrust', muscle: 'Glutes, hamstrings', kind: 'sets', cues: [
    'Upper back on the bench, feet flat and hip-width apart',
    'Chin slightly tucked, ribs down',
    'Drive through the heels and lift hips until the body is level; exhale',
    'Squeeze the glutes at the top, then lower under control'] },
  'leg-curl': { name: 'Leg curl', muscle: 'Hamstrings', kind: 'sets', cues: [
    'Pad sits just above your heels, hips pressed down',
    'Curl the heels toward your glutes and exhale',
    'Pause briefly at the top',
    'Lower slowly over about 2 seconds'] },
  'step-up': { name: 'Step-up', muscle: 'Quads, glutes', kind: 'sets', side: true, cues: [
    'Whole foot on the box, knee in line with the toes',
    'Push through the front heel to stand up tall; exhale',
    'Lower the back foot slowly to the floor',
    'Finish all reps on one side, then switch'] },
  'pallof': { name: 'Pallof press', muscle: 'Core (anti-rotation)', kind: 'sets', side: true, cues: [
    'Cable at chest height to your side, feet hip-width apart',
    'Hold the handle at your chest, then press straight out',
    'Do not let the cable twist you; exhale as you press',
    'Return to the chest and repeat, then switch sides'] },
  'carries': { name: 'Carries', muscle: 'Grip, core, shoulders', kind: 'carry', cues: [
    'Hold a heavy weight in each hand at your sides',
    'Stand tall with shoulders back and down',
    'Walk 30 m with short, steady steps and do not lean',
    'Rest 90 seconds, then repeat'] },
  'zone2': { name: 'Zone 2 cardio', muscle: 'Heart and endurance', kind: 'timed', cues: [
    'Pick a steady cardio activity',
    'Keep a pace where you can still talk in full sentences',
    'Breathe through the nose as much as you can',
    'Warm up first and finish with a 5-minute walk'] },
  'walk': { name: 'Walk', muscle: 'Active recovery', kind: 'timed', cues: [
    'Easy to brisk pace, relaxed shoulders',
    'Swing the arms naturally',
    'Stay tall and breathe easily'] },
  'mobility': { name: 'Mobility', muscle: 'Hips, back, shoulders', kind: 'timed', cues: [
    'Move slowly through the full range, no bouncing',
    'Reach up tall, then fold down with soft knees',
    'Breathe out as you fold, in as you reach',
    'Stop short of any pain'] }
};
