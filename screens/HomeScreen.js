// Today at a glance.
import { Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { group, streak } from '../utils/helpers';
import { Stat } from '../components/Stat';
import { useTheme } from '../hooks/useTheme';
import { SPLIT } from '../constants/split';
import { allSets, getProfile, iso } from '../database/db';

export function Home({ start }) {
  const { s, C } = useTheme();
  const sets = allSets(), days = group(sets, 'date'), today = SPLIT[new Date().getDay()];
  const monday = new Date();
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const week = sets.filter((x) => x.date >= iso(monday));
  const last = sets[0];
  return (
    <>
      <View style={[s.hero, { backgroundColor: today.color }]}>
        <Text style={s.heroSmall}>Ready, {getProfile().name || 'lifter'}?</Text>
        <Text style={s.heroBig}>{today.name} day</Text>
      </View>
      <Card><Stat n={streak(days)} label="workout streak" /></Card>
      <Card><Text style={s.title}>Last workout</Text><Text style={s.mute}>{last ? `${last.date}, ${days[last.date].length} set${days[last.date].length === 1 ? '' : 's'}` : 'Nothing logged yet'}</Text></Card>
      <Card color={today.color}><Text style={s.title}>Today’s focus</Text><Text style={s.mute}>{today.tip}</Text></Card>
      <Text style={s.head}>This week</Text>
      <View style={s.row}>
        <Stat n={Object.keys(group(week, 'date')).length} label="workouts" />
        <Stat n={Math.round(week.reduce((a, x) => a + x.reps * x.weight, 0))} label="kg lifted" />
        <Stat n={Math.max(0, ...week.map((x) => x.weight))} label="best lift, kg" />
      </View>
      <Button title="Quick start" onPress={start} />
    </>
  );
}
