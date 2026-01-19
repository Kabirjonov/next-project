"use client"
import React, { useState } from 'react';
import { 
  LayoutGrid, LineChart, PieChart, TrendingUp, 
  History, ShieldCheck, Search, RefreshCw, 
  ChevronDown, Plus 
} from 'lucide-react';
import { categories } from '@/constants/hobits';
import { useTranslation } from 'react-i18next';

const HobitsTypes = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState('Все');

  // Get translated label
  const getCategoryLabel = (category: any) => {
    const categoryMap: { [key: string]: string } = {
      'Все': t('habits.categories.all'),
      'Health': t('habits.categories.health'),
      'Career': t('habits.categories.career'),
      'Family': t('habits.categories.family'),
      'Personal': t('habits.categories.personal'),
      'Finance': t('habits.categories.finance'),
      'Education': t('habits.categories.education')
    };
    return categoryMap[category.id] || category.label;
  };

  return (
    <div className="w-full  text-slate-300 p-8 space-y-10 font-sans">
      

      <div className="flex flex-wrap gap-3 overflow-x-auto pb-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap border ${
              activeCategory === cat.id 
              ? 'text-white shadow-[0_0_20px_rgba(139,119,255,0.3)] border-(--brand-primary)' 
              : 'bg-secondary/5 border-white/5 text-slate-400 hover:border-white/20'
            }`}
          >
            <span>{cat.icon && <cat.icon size={18} />}</span>
            {getCategoryLabel(cat)}
          </button>
        ))}
      </div>

    </div>
  );
};

export default HobitsTypes;