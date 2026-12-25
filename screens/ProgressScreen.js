// Past workouts by date.
import { useState } from 'react';
import { Text, View } from 'react-native';
import { animate, group } from '../utils/helpers';
import { Card } from '../components/Card';
import { useTheme } from '../hooks/useTheme';
import { allSets, iso } from '../database/db';

export function Progress() {
  const { s, C } = useTheme();
  const [open, setOpen] = useState(null);
  const days = group(allSets(), 'date');
  const y = new Date();
  y.setDate(y.getDate() - 1);
  if (!Object.keys(days).length) return <Text style={s.mute}>No workouts yet. Save your first set on the Log tab.</Text>;
  return Object.entries(days).map(([date, list]) => (
    <View key={date}>
      <Text style={s.head}>{date === iso() ? 'Today' : date === iso(y) ? 'Yesterday' : date}</Text>
      {Object.entries(group(list, 'exercise')).map(([ex, rows]) => (
        <Card key={ex} onPress={() => { animate(); setOpen(open === date + ex ? null : date + ex); }}>
          <Text style={s.title}>{ex}</Text>
          <Text style={s.mute}>
            {open !== date + ex ? `${rows.length} set${rows.length === 1 ? '' : 's'}` : rows.map((x, i) => `Set ${i + 1}: ${ex === 'Cardio' ? x.reps + ' min' : `${x.reps} × ${x.weight} kg`}`).join('\n')}
          </Text>
        </Card>
      ))}
    </View>
  ));
}
