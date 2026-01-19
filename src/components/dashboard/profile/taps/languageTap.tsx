"use client"
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { languages } from '@/constants/lang';
import { useLangStore } from '@/store/lang.store';

const LanguageTap = () => {
  const { currentLang, setLang } = useLangStore();
  
  // Switchlar uchun vaqtinchalik holat (Storega qo'shmaguningizcha)
  const [autoTranslate, setAutoTranslate] = useState(true);
  const [aiTips, setAiTips] = useState(true);

  return (
    <div className="w-full animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="bg-card border border-white/5 rounded-[2.5rem] p-8 space-y-2 shadow-xl">
        
        {/* 1. Til tanlash */}
        <div className="py-4 space-y-4">
          <label className="text-white text-sm font-medium ml-1">Язык интерфейса</label>
          <div className="relative group">
            <select 
              value={currentLang}
              onChange={(e) => setLang(e.target.value as any)}
              className="w-full bg-[#090C10] border border-gray-800 text-white rounded-2xl py-4 px-5 appearance-none focus:outline-none focus:ring-2 focus:ring-brand-primary/50 transition-all cursor-pointer hover:border-gray-700"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name} {lang.flag}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 pointer-events-none" />
          </div>
        </div>

        <div className="h-[1px] bg-white/5 w-full" />

        {/* 2. Avtomatik tarjima */}
        <SettingSwitch 
          title="Автоматический перевод"
          description="Переводить задачи и привычки при смене языка"
          isEnabled={autoTranslate}
          onToggle={() => setAutoTranslate(!autoTranslate)}
        />

        <div className="h-[1px] bg-white/5 w-full" />
        {/* 3. AI Maslahatlar */}
        <SettingSwitch 
          title="AI советы"
          description="Получать персональные рекомендации от AI"
          isEnabled={aiTips}
          onToggle={() => setAiTips(!aiTips)}
        />

      </div>
    </div>
  );
};

// Takrorlanishni oldini olish uchun kichik yordamchi komponent
const SettingSwitch = ({ title, description, isEnabled, onToggle }: any) => (
  <div className="flex items-center justify-between py-6 group cursor-pointer" onClick={onToggle}>
    <div className="space-y-1">
      <h3 className="text-white font-medium transition-colors group-hover:text-brand-primary-light">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm">
        {description}
      </p>
    </div>
    <button 
      className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 ${
        isEnabled ? 'bg-brand-primary' : 'bg-gray-800'
      }`}
    >
      <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${
        isEnabled ? 'translate-x-6' : 'translate-x-1'
      }`} />
    </button>
  </div>
);

export default LanguageTap;