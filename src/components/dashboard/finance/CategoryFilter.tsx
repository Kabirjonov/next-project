"use client"
import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Filter } from 'lucide-react';

const categories = [
  "Зарплата", "Фриланс", "Инвестиции", "Подарок", 
  "Другое", "Еда", "Транспорт", "Коммунальные", "Развлечения"
];

export const CategoryFilter = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Tashqariga bosilganda yopish
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleCategory = (cat: string) => {
    setSelected(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
          isOpen ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400' : 'bg-secondary/10 border-border text-muted-foreground hover:border-muted-foreground/50'
        }`}
      >
        <Filter size={18} />
        <span className="text-sm font-medium">{t('finance.transactions.filters.categories')}</span>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 w-64 bg-[#0c0c0e] border border-border rounded-2xl p-4 shadow-2xl z-50 animate-in fade-in zoom-in duration-200">
          <p className="text-xs font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Фильтр по категориям</p>
          <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors group">
                <div className="relative flex items-center justify-center">
                  <input
                    type="checkbox"
                    checked={selected.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="peer sr-only"
                  />
                  <div className="w-5 h-5 border-2 border-muted-foreground rounded-full peer-checked:border-indigo-500 peer-checked:bg-indigo-500/20 transition-all" />
                  <div className="absolute w-2 h-2 rounded-full bg-indigo-500 scale-0 peer-checked:scale-100 transition-transform" />
                </div>
                <span className={`text-sm transition-colors ${selected.includes(cat) ? 'text-white' : 'text-muted-foreground group-hover:text-slate-300'}`}>
                  {cat}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};