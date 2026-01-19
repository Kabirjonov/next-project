"use client"
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { DollarSign, TrendingUp, TrendingDown, Database, Filter, Calendar } from 'lucide-react';
import { DateRangePicker } from './DateRangePicker';
import { CategoryFilter } from './CategoryFilter';

const filters = [
  { id: 'all', labelKey: 'finance.transactions.filters.all', icon: DollarSign },
  { id: 'income', labelKey: 'finance.transactions.filters.income', icon: TrendingUp },
  { id: 'expense', labelKey: 'finance.transactions.filters.expenses', icon: TrendingDown },
];

export const FilterTabs = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('all');

  return (
    <div className="w-full ">
      {/* Tab Konteyneri */}
      <div className="relative flex  gap-3 overflow-hidden ">
        
        <div 
          className="absolute h-[calc(100%-12px)] top-[6px] transition-all duration-300 ease-in-out bg-gradient-to-r from-[#8B77EB] to-[#6366F1] rounded-[1.8rem] shadow-lg shadow-indigo-500/20"
          style={{
            width: `calc(${100 / filters.length}% - 8px)`,
            left: `calc(${(filters.indexOf(filters.find(f => f.id === activeTab)!) * 100) / filters.length}% + 4px)`
          }}
        />

        {filters.map((tab) => {
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
             border border-border rounded-[2rem] 
                relative z-10 flex items-center justify-center gap-2.5 py-3 w-full 
                transition-colors duration-300 outline-none
                ${isActive ? 'text-white' : 'text-muted-foreground hover:text-foreground'}
              `}
            >
              <tab.icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-muted-foreground'}`} />
              <span className="text-sm font-semibold tracking-wide lowercase first-letter:uppercase">
                {t(tab.labelKey)}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex gap-2 py-3">
        <DateRangePicker />
        <CategoryFilter />
      </div>
    </div>
  );
};