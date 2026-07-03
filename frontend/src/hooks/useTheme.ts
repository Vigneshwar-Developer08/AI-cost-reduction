import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import type { Theme } from '../types';

export function useTheme() {
  const { theme, setTheme } = useAuthStore();

  useEffect(() => {
    const root = document.documentElement;
    const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    root.classList.toggle('dark', isDark);
  }, [theme]);


  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
  };

  const isDark = document.documentElement.classList.contains('dark');

  return { theme, setTheme, toggleTheme, isDark };
}
