import React, { useState } from 'react';
import { Lock, Eye, EyeOff, X } from 'lucide-react';
import { useDisplayLockStore } from '@/store/displaylock.store';

const SecurityTap = ({ isOpen, onClose }: any) => {
  const [step, setStep] = useState(1); // 1: New PIN, 2: Confirm PIN
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const { setPinCode } = useDisplayLockStore();

  const handleNext = () => {
    if (pin.length === 4) setStep(2);
  };

  const handleFinish = () => {
    setPinCode(pin);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-md">
      <div className="bg-[#0D1117] border border-white/10 w-full max-w-sm rounded-[2rem] p-8 relative">
        <button onClick={onClose} className="absolute right-6 top-6 text-gray-500"><X /></button>
        
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-4 bg-[#8B7CFF]/10 rounded-full text-[#8B7CFF]">
            <Lock size={32} />
          </div>
          <h3 className="text-xl font-semibold text-white">Установить PIN-код</h3>
          <p className="text-gray-400 text-sm">
            {step === 1 ? 'Создайте 4-значный PIN-код' : 'Подтвердите PIN-kod'}
          </p>

          <div className="relative w-full mt-4">
            <input 
              type={showPin ? "text" : "password"}
              maxLength={4}
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              className="w-full bg-[#161B22] border-2 border-[#8B7CFF]/30 rounded-2xl py-4 text-center text-2xl tracking-[1em] text-white focus:border-[#8B7CFF] outline-none"
              placeholder="••••"
            />
            <button 
              onClick={() => setShowPin(!showPin)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPin ? <EyeOff size={20}/> : <Eye size={20}/>}
            </button>
          </div>

          <div className="flex gap-2 mt-4">
             {[1,2,3,4].map(i => (
               <div key={i} className={`w-3 h-3 rounded-full ${pin.length >= i ? 'bg-[#8B7CFF]' : 'bg-gray-700'}`} />
             ))}
          </div>

          <div className="flex w-full gap-3 mt-8">
            <button onClick={onClose} className="flex-1 py-4 bg-gray-800 rounded-2xl text-white font-medium">Отмена</button>
            <button 
              onClick={step === 1 ? handleNext : handleFinish}
              disabled={pin.length < 4}
              className="flex-1 py-4 bg-gradient-to-r from-[#8B7CFF] to-[#5F8BFF] rounded-2xl text-white font-medium disabled:opacity-50"
            >
              {step === 1 ? 'Далее' : 'Установить'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default SecurityTap;
