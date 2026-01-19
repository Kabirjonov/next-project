import React, { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const SoundTap = () => {
  const [isEnabled, setIsEnabled] = useState(true);
  const [soundType, setSoundType] = useState('Звонок');
  const [volume, setVolume] = useState(77);
  
  // Haqiqiy audio obyekti (ixtiyoriy sinov uchun)
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  const toggleSound = () => {
    setIsEnabled(!isEnabled);
  };

  return (
    <div className="w-full p-1 animate-in fade-in duration-500">
      <div className={`bg-card border border-white/5 rounded-[2rem] p-6 transition-all duration-500 ${isEnabled ? 'shadow-[0_0_40px_rgba(139,124,255,0.05)]' : ''}`}>
        
        {/* Switch qismi */}
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h3 className="text-white text-lg font-medium">Включить звуки</h3>
            <p className="text-muted-foreground text-sm">Звуковые уведомления и эффекты</p>
          </div>
          
          <button 
            onClick={toggleSound}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors duration-300 focus:outline-none ${
              isEnabled ? 'bg-primary' : 'bg-secondary'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform duration-300 ${
                isEnabled ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>

        {/* Dinamik ochiladigan qism */}
        <div className={`overflow-hidden transition-all duration-500 ease-in-out ${
          isEnabled ? 'max-h-[300px] opacity-100 mt-6 pt-6 border-t border-white/5' : 'max-h-0 opacity-0'
        }`}>
          
          {/* Tip zvuka */}
          <div className="space-y-3 mb-8">
            <label className="text-white text-sm font-medium">Тип звука</label>
            <div className="relative group">
              <select 
                value={soundType}
                onChange={(e) => setSoundType(e.target.value)}
                className="w-full bg-[#090C10] border border-gray-800 text-white rounded-xl py-3 px-4 appearance-none focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all cursor-pointer group-hover:border-gray-700"
              >
                <option>Звонок</option>
                <option>Уведомление</option>
                <option>Будильник</option>
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
            </div>
          </div>

          {/* Gromkost (Volume Slider) */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-white text-sm font-medium">Громкость</label>
              <span className="text-muted-foreground text-sm tabular-nums">{volume}%</span>
            </div>
            
            <div className="relative flex items-center h-6">
              <input
                type="range"
                min="0"
                max="100"
                value={volume}
                onChange={(e) => setVolume(parseInt(e.target.value))}
                className="w-full h-1.5 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                style={{
                  background: `linear-gradient(to right, var(--brand-primary) 0%, var(--brand-primary) ${volume}%, #1f2937 ${volume}%, #1f2937 100%)`
                }}
              />
              {/* Slider Thumb custom style Tailwind v4 CSS or Global CSS bilan boshqariladi */}
            </div>
          </div>
        </div>
      </div>
      
      {/* Test audio (ixtiyoriy) */}
      <audio ref={audioRef} src="/sounds/notification.mp3" />
    </div>
  );
};

export default SoundTap;