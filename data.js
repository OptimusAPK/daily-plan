// All plan data, copied from the personal nutrition and training plan.
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const TARGETS = ['~2,150 kcal', '190–200 g protein', '38–40 g fibre'];

// Daily timeline. "lunch" and "dinner" are filled in from MENU for the chosen day.
const SCHEDULE = [
  { t: '8:00', title: 'Breakfast', key: 'breakfast', items: [
    '250 ml warm water with 2 g Ceylon cinnamon',
    '18 g chia in 120 ml water',
    '200 g Greek yogurt',
    '80 g berries',
    '8 g almonds',
    '100 g cooked eggs'] },
  { t: '1:35', title: 'Fibre', items: ['7 g Fibre 4 in 250–300 ml water'] },
  { t: '2:00', title: 'Lunch', key: 'lunch' },
  { t: '5:15', title: 'Snack', items: ['31 g whey in 250 ml water', '130 g apple/guava'] },
  { t: '6:30', title: 'Training', key: 'training' },
  { t: '8:00', title: 'Light dinner', key: 'dinner' }
];

const MENU = [
  { lunch: ['Chicken', 'masoor'],     dinner: ['180 g white fish', 'spinach'] },
  { lunch: ['Tilapia', 'moong'],      dinner: ['150 g chicken', 'beans'] },
  { lunch: ['Tofu', 'rajma'],         dinner: ['150 g chicken', 'broccoli'], breakfastExtra: '+ 31 g whey at breakfast' },
  { lunch: ['Chicken', 'toor'],       dinner: ['150 g tofu + 150 g egg whites', 'zucchini'] },
  { lunch: ['Shrimp', 'chana'],       dinner: ['150 g chicken', 'mushrooms'] },
  { lunch: ['Chicken', 'moong'],      dinner: ['180 g fish', 'mixed vegetables'] },
  { lunch: ['Fish', 'mixed dal'],     dinner: ['150 g chicken', 'spinach'] }
];

const LIMITS = [
  'Up to 20 g oil a day (7 g of it at dinner)',
  'Up to 4 g salt a day',
  'Cook protein and eggs thoroughly'
];

const SHOPPING = [
  ['Protein', 'Raw chicken 1,550 g · fish 900 g · shrimp 240 g · tofu 330 g · eggs 700 g · egg whites 150 g'],
  ['Dairy / supplements', 'Greek yogurt 1,400 g · whey 248 g · Fibre 4 49 g'],
  ['Dry legumes', 'Moong 150 g · masoor, rajma, toor, chana, mixed dal 75 g each'],
  ['Grains', 'Rice 525 g · multigrain flour 320 g'],
  ['Produce', 'Berries 560 g · apple/guava 910 g · salad 910 g · dinner vegetables 1,600 g'],
  ['Other', 'Chia 126 g · almonds 56 g · cinnamon 14 g · oil 140 g · spices']
];

// Training split. Plain strings are exercise ids (see exercises.js).
// Objects are timed activities.
const TRAINING = [
  { name: 'Chest, shoulders, triceps, core', list: ['chest-press', 'incline-press', 'shoulder-press', 'pushdown', 'dead-bug'] },
  { name: 'Legs and cardio', list: ['leg-press', 'goblet-squat', 'split-squat', 'leg-extension', { id: 'zone2', dur: '20 min' }] },
  { name: 'Back and biceps', list: ['pulldown', 'seated-row', 'one-arm-row', 'face-pull', 'curl'] },
  { name: 'Active recovery', list: [{ id: 'walk', dur: '30 min' }, { id: 'mobility', dur: '10 min' }] },
  { name: 'Hamstrings, glutes, core', list: ['rdl', 'hip-thrust', 'leg-curl', 'step-up', 'pallof'] },
  { name: 'Cardio and carries', list: [{ id: 'zone2', dur: '35–40 min' }, 'carries'] },
  { name: 'Rest day', list: [] }
];

const WEEKS = [
  { label: 'Week 1', sets: 3, reps: 10, rir: '2', carrySets: 4 },
  { label: 'Week 2', sets: 3, reps: 12, rir: '2', carrySets: 4 },
  { label: 'Week 3', sets: 4, reps: 10, rir: '1–2', carrySets: 4 },
  { label: 'Week 4 (deload)', sets: 2, reps: 10, rir: '3', carrySets: 2 }
];

const TRAINING_RULES = [
  'Warm up for 5 minutes',
  'Rest 90 seconds between sets',
  'Exhale on the effort',
  'Finish with a 5-minute walk'
];
