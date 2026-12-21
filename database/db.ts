import * as SQLite from 'expo-sqlite';

const db = SQLite.openDatabaseSync('repbook.db');
db.execSync(`
  CREATE TABLE IF NOT EXISTS sets (id INTEGER PRIMARY KEY, date TEXT, exercise TEXT, reps INTEGER, weight REAL);
  CREATE TABLE IF NOT EXISTS profile (id INTEGER PRIMARY KEY, name TEXT, goal TEXT, body TEXT);
`);

export type SetRow = { id: number; date: string; exercise: string; reps: number; weight: number };
export type ProfileData = { name: string; goal: string; body: string };

export const iso = (d: Date = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const allSets = () => db.getAllSync<SetRow>('SELECT * FROM sets ORDER BY date DESC, id ASC');
export const addSet = (ex: string, reps: number, weight: number) =>
  db.runSync('INSERT INTO sets (date, exercise, reps, weight) VALUES (?, ?, ?, ?)', iso(), ex, reps, weight);
export const deleteSet = (id: number) => db.runSync('DELETE FROM sets WHERE id = ?', id);
export const getProfile = (): ProfileData => db.getFirstSync<ProfileData>('SELECT * FROM profile WHERE id = 1') || { name: '', goal: '', body: '' };
export const saveProfile = (p: ProfileData) =>
  db.runSync('INSERT OR REPLACE INTO profile (id, name, goal, body) VALUES (1, ?, ?, ?)', p.name, p.goal, p.body);
