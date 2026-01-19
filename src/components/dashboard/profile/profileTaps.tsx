"use client"
import { useState } from 'react';
import {Globe,   Settings,
    Users,
    Laptop,
    Trophy,
    Volume2,
    Send,
    ShieldCheck, } from 'lucide-react';
import View from './taps/view';
import { FriendsTab } from './taps/FriendsTab';
import DeviceTab from './taps/deviceTap';
import AchievementTab from './taps/AppearanceTab';
import SoundTap from './taps/soundTap';
import LanguageTap from './taps/languageTap';
import TelegramTaps from './taps/TelegramTaps';
import SecurityTap from './taps/security';
import { useThemeStore } from '@/store/theme.store';
import { THEMES } from '@/constants/themes';

export const ProfileTabs = ({ t }: { t: any }) => {
    const [activeTab, setActiveTab] = useState(t("profile.tabs.general"));
    const { theme, setTheme } = useThemeStore();

    // Apply theme to document root
    const applyTheme = (selectedTheme: string) => {
        const root = document.documentElement;
        
        // Remove all theme classes
        root.classList.remove('light', 'dark', 'deepBlue', 'purple', 'oled');
        
        // Add new theme class
        root.classList.add(selectedTheme);
        
        // Update CSS variables for theme colors
        const selectedThemeData = THEMES.find(theme => theme.id === selectedTheme);
        if (selectedThemeData?.cssVariables) {
            Object.entries(selectedThemeData.cssVariables).forEach(([key, value]) => {
                root.style.setProperty(key, value);
            });
        }
        
        // Store theme
        setTheme(selectedTheme as any);
    };

    // Tablar ro'yxati
  
	const tabs = [
		{ name: t("profile.tabs.general"), icon: <Settings size={16} /> },
		{ name: t("profile.tabs.friends"), icon: <Users size={16} /> },
		{ name: t("profile.tabs.devices"), icon: <Laptop size={16} /> },
		{ name: t("profile.tabs.achievements"), icon: <Trophy size={16} /> },
		{ name: t("profile.tabs.sound"), icon: <Volume2 size={16} /> },
		{ name: t("profile.tabs.language"), icon: <Globe size={16} /> },
		{ name: t("profile.tabs.telegram"), icon: <Send size={16} /> },
		{ name: t("profile.tabs.security"), icon: <ShieldCheck size={16} /> },
	];

    return (
        <div className="w-full  space-y-6">
            {/* 1. TABS NAVIGATSIYA */}
            <div className='bg-[#161B22]/50 border border-white/5 rounded-[1.5rem] p-2 flex flex-wrap gap-1 backdrop-blur-md'>
                {tabs.map(tab => (
                    <button
                        key={tab.name}
                        onClick={() => setActiveTab(tab.name)}
                        className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                            activeTab === tab.name
                                ? "bg-white/10 text-white shadow-[0_0_20px_rgba(255,255,255,0.05)] border border-white/10"
                                : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                        }`}
                    >
                        {tab.icon}
                        {tab.name}
                    </button>
                ))}
            </div>

            {/* 2. DINAMIK BODY QISMI */}
            <div className="transition-all duration-500 animate-in fade-in slide-in-from-bottom-2">
                
                {/* 1-TAB: PROFIL (Misol uchun) */}
   

                {/* 2-TAB: APPEARANCE (Siz yuborgan qism) */}
                      {activeTab === t("profile.tabs.general") &&  <View/>}
              {activeTab === t("profile.tabs.achievements") && <AchievementTab />}
                {activeTab === t("profile.tabs.friends") && <FriendsTab />}
                {activeTab === t("profile.tabs.devices") && <DeviceTab />}
                {activeTab === t("profile.tabs.sound") && <SoundTap />}
                {activeTab === t("profile.tabs.language") && <LanguageTap />}
                {activeTab === t("profile.tabs.telegram") && <TelegramTaps />}
                {activeTab === t("profile.tabs.security") && <SecurityTap />}
            </div>
        </div>
    );
};