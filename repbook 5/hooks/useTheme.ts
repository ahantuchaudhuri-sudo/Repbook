import { createContext, useContext } from 'react';
import { STYLES, THEMES } from '../constants/theme';

export const Theme = createContext<'light' | 'dark'>('light');

export const useTheme = () => {
  const mode = useContext(Theme);
  return { s: STYLES[mode], C: THEMES[mode] };
};
