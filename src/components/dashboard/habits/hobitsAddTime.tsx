"use client"
import React, { useState } from 'react';
import { Clock, Plus, X } from 'lucide-react';

export const DynamicTimePicker = () => {
  // Bir nechta vaqtlarni saqlash uchun array (backendga yuborish uchun tayyor)
  const [reminderTimes, setReminderTimes] = useState(['09:00']);

  // Yangi vaqt qo'shish
  const addTime = () => {
    setReminderTimes([...reminderTimes, '12:00']);
  };

  // Vaqtni o'chirish
  const removeTime = (index: number) => {
    if (reminderTimes.length > 1) {
      setReminderTimes(reminderTimes.filter((_, i) => i !== index));
    }
  };

  // Vaqtni o'zgartirish
  const updateTime = (index: number, newTime: string) => {
    const updated = [...reminderTimes];
    updated[index] = newTime;
    setReminderTimes(updated);
  };

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-muted-foreground ml-1">
        Время напоминаний
      </label>
      
      <div className="space-y-3">
        {reminderTimes.map((time, index) => (
          <div key={index} className="flex gap-3 animate-in fade-in slide-in-from-left-2 duration-300">
            <div className="flex-1 relative group">
              {/* Yashirin haqiqiy time input */}
              <input
                type="time"
                value={time}
                onChange={(e) => updateTime(index, e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer z-20"
              />
              
              {/* Vizual chiroyli qatlam */}
              <div className="bg-white/5 border border-white/10 rounded-2xl py-4 px-5 flex items-center justify-between text-white group-hover:border-indigo-500/50 transition-all">
                <span className="text-lg font-medium tracking-wider">
                  {time}
                </span>
                <Clock size={18} className="text-muted-foreground group-hover:text-indigo-400 transition-colors" />
              </div>
            </div>

            {index === 0 ? (
              // Birinchi element uchun qo'shish tugmasi
              <button 
                type="button" 
                onClick={addTime}
                className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-indigo-500/20 hover:border-indigo-500/50 transition-all group"
              >
                <Plus size={20} className="text-indigo-400 group-hover:scale-110 transition-transform" />
              </button>
            ) : (
              // Keyingi elementlar uchun o'chirish tugmasi
              <button 
                type="button" 
                onClick={() => removeTime(index)}
                className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl hover:bg-rose-500/20 transition-all group"
              >
                <X size={20} className="text-rose-500 group-hover:rotate-90 transition-transform" />
              </button>
            )}
          </div>
        ))}
      </div>
      
      <p className="text-[10px] text-muted-foreground ml-1 italic">
        * Нажмите på время, чтобы изменить его
      </p>
    </div>
  );
};