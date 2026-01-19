import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { THEMES } from '@/constants/themes';

type Theme = typeof THEMES[number]['id'];

interface ThemeStore {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeStore>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => {
        const currentIndex = THEMES.findIndex(t => t.id === get().theme);
        const nextIndex = (currentIndex + 1) % THEMES.length;
        set({ theme: THEMES[nextIndex].id });
      },
    }),
    { name: 'planny-theme' }
  )
);
