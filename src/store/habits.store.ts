import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Habit {
  id: string;
  title: string;
  category: string;
  days: string[];
  time?: string;
  completedDates: string[];
  createdAt: string;
}

interface HabitsStore {
  habits: Habit[];
  addMode: boolean;
  setHabits: (habits: Habit[]) => void;
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completedDates'>) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  toggleAddMode: (open?: boolean) => void;
  toggleHabitComplete: (habitId: string, date: string) => void;
}

export const useHabitsStore = create<HabitsStore>()(
  persist(
    (set, get) => ({
      habits: [],
      addMode: false,
      
      setHabits: (habits) => set({ habits }),
      
      addHabit: (habitData) => {
        const newHabit: Habit = {
          ...habitData,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
          completedDates: [],
        };
        set((state) => ({ habits: [...state.habits, newHabit] }));
      },
      
      updateHabit: (id, updates) => {
        set((state) => ({
          habits: state.habits.map((habit) =>
            habit.id === id ? { ...habit, ...updates } : habit
          ),
        }));
      },
      
      deleteHabit: (id) => {
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== id),
        }));
      },
      
      toggleAddMode: (open) => {
        set((state) => ({
          addMode: open !== undefined ? open : !state.addMode,
        }));
      },
      
      toggleHabitComplete: (habitId, date) => {
        set((state) => ({
          habits: state.habits.map((habit) => {
            if (habit.id === habitId) {
              const isCompleted = habit.completedDates.includes(date);
              return {
                ...habit,
                completedDates: isCompleted
                  ? habit.completedDates.filter((d) => d !== date)
                  : [...habit.completedDates, date],
              };
            }
            return habit;
          }),
        }));
      },
    }),
    {
      name: 'habits-storage',
    }
  )
);
