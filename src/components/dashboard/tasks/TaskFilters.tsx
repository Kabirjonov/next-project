"use client"
import React, { useState } from 'react';
import { Calendar, AlertCircle, CheckCircle2 } from "lucide-react";

// 1. Filter turlarini enum yoki tip sifatida aniqlaymiz
type FilterType = 'today' | 'yesterday' | 'tomorrow' | 'week' | 'all' | 'overdue';

interface FilterItem {
  id: FilterType;
  label: string;
  icon: React.ReactNode;
}

// 2. Ma'lumotlarni komponentdan tashqarida saqlash osonroq boshqarish imkonini beradi
const FILTER_OPTIONS: FilterItem[] = [
  { id: 'today', label: 'Сегодня', icon: <Calendar size={16} /> },
  { id: 'yesterday', label: 'Вчера', icon: <Calendar size={16} /> },
  { id: 'tomorrow', label: 'Завтра', icon: <Calendar size={16} /> },
  { id: 'week', label: 'Неделя', icon: <Calendar size={16} /> },
  { id: 'all', label: 'Все', icon: <CheckCircle2 size={16} /> },
  { id: 'overdue', label: 'Не успели', icon: <AlertCircle size={16} /> },
];

export const TaskFilters = () => {
  // 3. Aktiv filterni saqlash uchun state
  const [activeFilter, setActiveFilter] = useState<FilterType>('today');

  return (
    <div className="flex flex-wrap gap-2 my-4">
      {FILTER_OPTIONS.map((item) => {
        const isActive = activeFilter === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => setActiveFilter(item.id)} // 4. Click bo'lganda stateni yangilash
            className={`
              flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-300
              ${isActive 
                ? 'bg-primary/15 border-primary text-primary shadow-[var(--glow-primary)] scale-105' 
                : 'bg-secondary/20 border-border text-muted-foreground hover:border-muted-foreground/40 hover:bg-secondary/40'}
            `}
          >
            {/* Ikonka bor-yo'qligini tekshirish (ixtiyoriy) */}
            {item.icon && (
              <span className={`${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                {item.icon}
              </span>
            )}
            {item.label}
          </button>
        );
      })}
    </div>
  );
};