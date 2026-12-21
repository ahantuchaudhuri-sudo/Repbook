// The weekly workout plan.
const end = ['Abs crunches', 'Cardio'];
const day = (name, color, tip, ex) => ({ name, color, tip, ex: ex.length ? [...ex, ...end] : [] });
const rest = day('Rest', '#98a4b8', 'Sleep well, eat well, walk a little.', []);
// Index 0 is Sunday. Edit this list to change your plan.
export const SPLIT = [
  day('Lower', '#7a4cc2', 'Control the lowering part of each rep.', ['Romanian deadlift', 'Leg press', 'Leg curl', 'Calf raise']),
  rest,
  day('Push', '#d93a3a', 'Keep your shoulder blades set when you press.', ['Bench press', 'Overhead press', 'Incline dumbbell press', 'Triceps pushdown']),
  day('Pull', '#2468c9', 'Lead each pull with your elbows.', ['Lat pulldown', 'Barbell row', 'Face pull', 'Biceps curl']),
  day('Legs', '#b98806', 'Brace before every squat rep.', ['Squat', 'Leg press', 'Leg extension', 'Calf raise']),
  rest,
  day('Upper', '#2b9257', 'Match your pushing sets with pulling sets.', ['Incline press', 'Seated row', 'Lateral raise', 'Hammer curl']),
];
