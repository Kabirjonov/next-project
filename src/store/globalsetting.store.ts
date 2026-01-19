import { create } from "zustand";
import { persist } from "zustand/middleware";

interface Device {
  id: string;
  type: string;
  name: string;
}

interface SettingsState {
  // Language & AI
  lang: string;
  autoTranslate: boolean;
  aiTips: boolean;
  
  // Security
  isPinEnabled: boolean;
  pinCode: string | null;
  autoLockTime: string;
  lockOnMinimize: boolean;
  
  // Devices
  devices: Device[];
  
  // Actions
  setLang: (lang: string) => void;
  setToggle: (key: keyof SettingsState, value: boolean) => void;
  setPinCode: (pin: string) => void;
  setAutoLockTime: (time: string) => void;
  addDevice: (device: Omit<Device, 'id'>) => void;
  removeDevice: (id: string) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      lang: "English",
      autoTranslate: true,
      aiTips: true,
      isPinEnabled: false,
      pinCode: null,
      autoLockTime: "5 минут",
      lockOnMinimize: false,
      devices: [],

      setLang: (lang) => set({ lang }),
      setToggle: (key, value) => set({ [key]: value } as any),
      setPinCode: (pin) => set({ pinCode: pin, isPinEnabled: true }),
      setAutoLockTime: (time) => set({ autoLockTime: time }),
      addDevice: (device) => set((state) => ({
        devices: [...state.devices, { ...device, id: Math.random().toString(36).substr(2, 9) }]
      })),
      removeDevice: (id) => set((state) => ({
        devices: state.devices.filter(d => d.id !== id)
      })),
    }),
    { name: "planny-app-settings" }
  )
);