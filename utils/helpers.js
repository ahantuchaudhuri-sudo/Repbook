// Grouping, animation and streak counting.
// Small shared functions.
import { LayoutAnimation } from 'react-native';
import { SPLIT } from '../constants/split';
import { iso } from '../database/db';

export const animate = () => LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

export const group = (list, key) => list.reduce((g, x) => ((g[x[key]] ||= []).push(x), g), {});

export function streak(days) {
  let n = 0;
  const d = new Date();
  for (let i = 0; i < 400; i++) {
    if (days[iso(d)]) n++;
    else if (i && SPLIT[d.getDay()].ex.length) break;
    d.setDate(d.getDate() - 1);
  }
  return n;
}
