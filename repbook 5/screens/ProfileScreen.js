// Stats and personal details.
import { useState } from 'react';
import { Alert, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Field } from '../components/Field';
import { group } from '../utils/helpers';
import { Stat } from '../components/Stat';
import { useTheme } from '../hooks/useTheme';
import { allSets, getProfile, saveProfile } from '../database/db';

export function Profile() {
  const { s, C } = useTheme();
  const [p, setP] = useState(getProfile);
  const sets = allSets();
  return (
    <>
      <View style={s.avatar}><Text style={s.big}>{(p.name || '?')[0].toUpperCase()}</Text></View>
      <View style={s.row}>
        <Stat n={sets.length} label="sets logged" />
        <Stat n={Object.keys(group(sets, 'date')).length} label="training days" />
        <Stat n={Object.keys(group(sets, 'exercise')).length} label="exercises" />
      </View>
      {([['name', 'Name'], ['goal', 'Goal'], ['body', 'Body weight (kg)']]).map(([k, label]) => (
        <Field key={k} placeholder={label} value={p[k]} onChangeText={(v) => setP({ ...p, [k]: v })} />
      ))}
      <Button title="Save profile" onPress={() => { saveProfile(p); Alert.alert('Profile saved'); }} />
    </>
  );
}
