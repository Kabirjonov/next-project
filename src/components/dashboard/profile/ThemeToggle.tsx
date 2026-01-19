import React, { useState, useRef, useEffect } from 'react';
import { Moon, Sun, Monitor, Check } from 'lucide-react';
import { useThemeStore } from '@/store/theme.store';

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, setTheme } = useThemeStore(); // setTheme ni store dan olish kerak
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Menyudan tashqariga bosilganda yopish uchun
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuRef]);

  const themeOptions = [
    { label: 'Светлая', value: 'light', icon: Sun, iconColor: 'text-yellow-400' },
    { label: 'Темная', value: 'dark', icon: Moon, iconColor: 'text-blue-400' },
    { label: 'Системная', value: 'system', icon: Monitor, iconColor: 'text-gray-400' },
  ];

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme);
    setIsOpen(false);
  };

  // Hozirgi faol temani aniqlash (rasmdagi 'dark' ga o'xshash)
  const currentThemeValue = themeOptions.find(option => theme.includes(option.value))?.value || 'system';


  return (
    <div className={`relative ${className}`} ref={menuRef}>
      {/* Asosiy tugma */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2  rounded-lg transition-all duration-300 hover:bg-[#161B22]/70 "
        title="Change theme"
      >
        <Moon size={20} className="text-blue-400" />
      </button>

      {/* Dropdown Menyu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-secondary border border-white/10 rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="py-1">
            {themeOptions.map((option) => {
              const Icon = option.icon;
              const isSelected = currentThemeValue === option.value;

              return (
                <button
                  key={option.value}
                  onClick={() => handleThemeChange(option.value)}
                  className={`flex items-center w-full px-4 py-2 text-sm text-left text-white hover:bg-glow-primary transition-colors duration-200 ${isSelected ? 'bg-white/5' : ''}`}
                >
                  <Icon size={18} className={`mr-3 ${option.iconColor}`} />
                  <span className="flex-grow">{option.label}</span>
                  {isSelected && <Check size={18} className="text-blue-400 ml-2" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}