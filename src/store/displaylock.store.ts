import { create } from "zustand";
import { persist } from "zustand/middleware";

interface displayLock {
    isLocked: boolean;
    pinCode: string | null;
    isPinSet: boolean;
    autoLockTime: number; // minutlarda
    lockOnMinimize: boolean;
    setPinCode: (pin: string) => void;
    toggleLock: (status: boolean) => void;
    setAutoLockTime: (time: number) => void;
    toggleMinimizeLock: () => void;
    logout: () => void;
}

export const useDisplayLockStore = create<displayLock>()(
    persist(
        (set) => ({
            isLocked: false,
            pinCode: null,
            isPinSet: false,
            autoLockTime: 5,
            lockOnMinimize: false,
            setPinCode: (pin) => set({ pinCode: pin, isPinSet: true }),
            toggleLock: (status) => set({ isLocked: status }),
            setAutoLockTime: (time) => set({ autoLockTime: time }),
            toggleMinimizeLock: () => set((state) => ({ lockOnMinimize: !state.lockOnMinimize })),
            logout: () => set({ pinCode: null, isPinSet: false, isLocked: false }),
        }),
        { name: "planny-security" }
    )
);