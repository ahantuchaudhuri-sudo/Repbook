// Tap an exercise to add reps and weight.
// Log sets for a workout.
import { useState } from 'react';
import { Alert, Pressable, Text, View } from 'react-native';
import { animate } from '../utils/helpers';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Field } from '../components/Field';
import { useTheme } from '../hooks/useTheme';
import { SPLIT } from '../constants/split';
import { addSet, allSets, deleteSet, iso } from '../database/db';

export function Log() {
  const { s, C } = useTheme();
  const [pick, setPick] = useState(new Date().getDay());
  const [open, setOpen] = useState(null);
  const [reps, setReps] = useState('');
  const [weight, setWeight] = useState('');
  const [, refresh] = useState(0);
  const plan = SPLIT[pick], done = allSets().filter((x) => x.date === iso());

  const save = (ex) => {
    const r = parseInt(reps, 10), w = parseFloat(weight || '0');
    if (!(r > 0) || !(w >= 0)) return Alert.alert('Enter reps to save this set');
    animate();
    addSet(ex, r, w);
    refresh((n) => n + 1);
  };

  return (
    <>
      <View style={s.row}>
        {[2, 3, 4, 6, 0].map((i) => (
          <Pressable key={i} onPress={() => { animate(); setPick(i); }} style={[s.chip, { borderColor: SPLIT[i].color }, i === pick && { backgroundColor: SPLIT[i].color }]}>
            <Text style={[s.chipText, i === pick && { color: '#fff' }]}>{SPLIT[i].name}</Text>
          </Pressable>
        ))}
      </View>
      {!plan.ex.length && <Text style={s.mute}>Rest day. Pick a workout above to train anyway.</Text>}
      {plan.ex.map((ex) => {
        const mine = done.filter((x) => x.exercise === ex);
        const cardio = ex === 'Cardio';
        return (
          <Card key={ex} color={plan.color} onPress={() => { animate(); setOpen(open === ex ? null : ex); setReps(''); setWeight(''); }}>
            <Text style={s.title}>{ex}{mine.length ? `  ✓ ${mine.length}` : ''}</Text>
            {open === ex && (
              <>
                {mine.map((x) => (
                  <View key={x.id} style={s.row}>
                    <Text style={[s.mute, { flex: 1 }]}>{cardio ? `${x.reps} min` : `${x.reps} × ${x.weight} kg`}</Text>
                    <Pressable hitSlop={12} onPress={() => { animate(); deleteSet(x.id); refresh((n) => n + 1); }}><Text style={s.mute}>Delete</Text></Pressable>
                  </View>
                ))}
                <View style={s.row}>
                  {!cardio && <Field style={{ flex: 1 }} placeholder="kg" keyboardType="decimal-pad" value={weight} onChangeText={setWeight} />}
                  <Field style={{ flex: 1 }} placeholder={cardio ? 'minutes' : 'reps'} keyboardType="number-pad" value={reps} onChangeText={setReps} />
                </View>
                <Button title="Save set" onPress={() => save(ex)} />
              </>
            )}
          </Card>
        );
      })}
    </>
  );
}
