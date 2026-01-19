import { create } from 'zustand';

// 1. Qurilma obyektining strukturasi
interface Device {
  id: number;
  type: string;
  deviceId: string;
  name: string;
}

// 2. Store-ning umumiy holati va funksiyalari (State + Actions)
interface DeviceStore {
  devices: Device[];
  addDevice: (newDevice: Device) => void;
  removeDevice: (id: number) => void;
}

// 3. Store yaratish (generic tip beriladi)
export const useDeviceStore = create<DeviceStore>((set) => ({
  devices: [],
  
  addDevice: (newDevice) => 
    set((state) => ({ 
      devices: [...state.devices, newDevice] 
    })),

  removeDevice: (id) => 
    set((state) => ({ 
      devices: state.devices.filter((d) => d.id !== id) 
    })),
}));