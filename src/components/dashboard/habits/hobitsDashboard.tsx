"use client";
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useHabitsStore } from '@/store/habits.store';
import { Check, X, Target, Calendar, Clock,  Plus } from 'lucide-react';
import { categories } from '@/constants/hobits';

export default function HabitDashboard() {
  const { t } = useTranslation();
  const { habits, deleteHabit } = useHabitsStore();


  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.icon : Target;
  };

  const getCategoryLabel = (categoryId: string) => {
    const categoryMap: { [key: string]: string } = {
      'Все': t('habits.categories.all'),
      'Health': t('habits.categories.health'),
      'Career': t('habits.categories.career'),
      'Family': t('habits.categories.family'),
      'Personal': t('habits.categories.personal'),
      'Finance': t('habits.categories.finance'),
      'Education': t('habits.categories.education')
    };
    return categoryMap[categoryId] || categoryId;
  };

  const handleDeleteHabit = (habitId: string) => {
    if (window.confirm(t('habits.deleteConfirm'))) {
      deleteHabit(habitId);
    }
  };

  if (habits.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 bg-secondary/30 rounded-[3rem] border-2 border-dashed border-white/5">
        <div className="p-5 bg-indigo-500/10 rounded-3xl text-indigo-400 mb-6 relative">
          <Target size={40} />
          <div className="absolute bottom-4 right-4 w-4 h-4 bg-emerald-400 rounded-full border-2 border-[#09090b]"></div>
        </div>
        <h2 className="text-xl font-bold mb-2 text-foreground">{t('habits.startTracking')}</h2>
        <p className="text-slate-500 text-center max-w-sm mb-8 text-sm px-6">
          {t('habits.startDescription')}
        </p>
        <button 
          onClick={() => {
            // Trigger add modal through parent component
            const event = new CustomEvent('openAddHabitModal');
            window.dispatchEvent(event);
          }}
          className="flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-[#8B77EB] to-[#6366F1] font-bold shadow-xl shadow-indigo-500/25 hover:scale-105 transition-transform"
        >
          <Plus size={22} />
          {t('habits.createFirst')}
        </button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-4">
      {habits.map((habit) => (
        <div
          key={habit.id}
          className="bg-secondary/10 border border-border rounded-2xl p-6 hover:border-primary/30 transition-all"
        >
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-background border border-border">
                {getCategoryIcon(habit.category) && (
                  <span className="text-2xl text-indigo-400">
                    {React.createElement(getCategoryIcon(habit.category), { size: 24 })}
                  </span>
                )}
              </div>
              <div>
                <h4 className="text-lg font-semibold text-foreground mb-2">{habit.title}</h4>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {getCategoryLabel(habit.category)}
                  </span>
                  {habit.time && (
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {habit.time}
                    </span>
                  )}
                </div>
                <div className="flex gap-1 mt-2">
                  {habit.days.map((day, index) => (
                    <div
                      key={index}
                      className="w-8 h-8 rounded-full bg-background border border-border flex items-center justify-center text-xs font-medium"
                    >
                      {day}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
       
              <button className="p-2 text-muted-foreground hover:text-foreground transition-colors"      onClick={() => handleDeleteHabit(habit.id)}>
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}