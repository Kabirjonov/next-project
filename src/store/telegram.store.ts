import { create } from 'zustand';

interface TelegramState {
  isConnected: boolean;
  generatedCode: string | null;
  setIsConnected: (status: boolean) => void;
  generateNewCode: () => void;
}

export const useTelegramStore = create<TelegramState>((set) => ({
  isConnected: false,
  generatedCode: null,
  setIsConnected: (status) => set({ isConnected: status }),
  generateNewCode: () => set({ generatedCode: Math.floor(100000 + Math.random() * 900000).toString() }),
}));