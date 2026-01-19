"use client"
import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from 'lucide-react';

export const DateRangePicker = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date(2026, 0, 19));
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 0, 1)); // Yanvar 2026 dan boshlash
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Tashqariga bosilganda yopish
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Kalendar uchun kunlarni hisoblash funksiyasi
  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const days = new Array(firstDay).fill(null); // Bo'sh kataklar (oy boshlanishidan oldin)
    
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i));
    }
    return days;
  };

  const nextMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  const prevMonth = () => setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));

  const monthName = (date: Date) => date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  // Ikkinchi oyni hisoblash (Fevral kabi yonma-yon turishi uchun)
  const secondMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);

  return (
    <div className="relative inline-block" ref={containerRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${
          isOpen ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400' : 'bg-secondary/10 border-border text-muted-foreground hover:border-muted-foreground/50'
        }`}
      >
        <CalendarIcon size={18} />
        <span className="text-sm font-medium">
          {selectedDate ? selectedDate.toLocaleDateString('ru-RU') : t('finance.transactions.filters.dates')}
        </span>
      </button>

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 w-[600px] bg-[#0c0c0e] border border-border rounded-2xl p-6 shadow-2xl z-50 animate-in fade-in zoom-in duration-200">
          <h3 className="text-lg font-semibold mb-6">Период</h3>
          
          <div className="flex gap-8">
            {[currentMonth, secondMonth].map((month, index) => (
              <div key={index} className="flex-1">
                <div className="flex items-center justify-between mb-4 px-2">
                  {index === 0 ? (
                    <ChevronLeft size={20} className="text-muted-foreground cursor-pointer hover:text-white" onClick={prevMonth} />
                  ) : <div className="w-5" />}
                  
                  <span className="font-medium text-sm">{monthName(month)}</span>
                  
                  {index === 1 ? (
                    <ChevronRight size={20} className="text-muted-foreground cursor-pointer hover:text-white" onClick={nextMonth} />
                  ) : <div className="w-5" />}
                </div>

                <div className="grid grid-cols-7 gap-1 text-center">
                  {weekDays.map(d => <span key={d} className="text-[11px] text-muted-foreground py-2 font-bold">{d}</span>)}
                  
                  {getDaysInMonth(month).map((date, i) => {
                    if (!date) return <div key={`empty-${i}`} className="py-2" />;
                    
                    const isSelected = selectedDate?.toDateString() === date.toDateString();
                    const isToday = new Date().toDateString() === date.toDateString();

                    return (
                      <button
                        key={date.toISOString()}
                        onClick={() => setSelectedDate(date)}
                        className={`text-sm py-2 rounded-lg transition-all relative ${
                          isSelected 
                            ? 'bg-indigo-600 text-white font-bold shadow-lg shadow-indigo-500/20' 
                            : 'hover:bg-white/5 text-slate-300'
                        } ${isToday && !isSelected ? 'text-indigo-400 border border-indigo-500/30' : ''}`}
                      >
                        {date.getDate()}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};