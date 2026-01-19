"use client";

import { X, Calendar, Briefcase, RefreshCcw, Bell, PlusCircle } from "lucide-react";

export function TaskModal() {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
      <div className="w-full max-w-md bg-[#0a0c10] border border-white/10 rounded-[32px] p-6 shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-start mb-6">
          <textarea
            placeholder="Что нужно сделать?"
            className="w-full bg-transparent border-none text-xl font-medium text-white focus:ring-0 placeholder:text-slate-500 resize-none h-16"
          />
          <button className="p-1 hover:bg-white/10 rounded-full text-slate-400 transition-colors">
            <X size={20} />
          </button>
        </div>

        {/* Form Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold ml-1">Дата и время</label>
            <div className="flex items-center gap-2 bg-white/5 border border-white/5 p-3 rounded-2xl text-sm text-slate-200">
              <Calendar size={16} className="text-[#8B7CFF]" />
              <span>19 янв.</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold ml-1">Модуль</label>
            <div className="flex items-center justify-between bg-white/5 border border-white/5 p-3 rounded-2xl text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <Briefcase size={16} className="text-orange-400" />
                <span>Работа</span>
              </div>
              <ChevronDown size={14} />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold ml-1">Повторения</label>
            <div className="flex items-center gap-2 bg-white/5 border border-white/5 p-3 rounded-2xl text-sm text-slate-200">
              <RefreshCcw size={16} className="text-[#8B7CFF]" />
              <span>Не повторять</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-[10px] uppercase tracking-wider text-slate-500 font-bold ml-1">Напоминания</label>
            <div className="flex items-center gap-2 bg-white/5 border border-white/5 p-3 rounded-2xl text-sm text-slate-200">
              <Bell size={16} className="text-yellow-500" />
              <span>Без напоминания</span>
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Добавить подзадачу..." 
              className="w-full bg-white/5 border-none rounded-2xl p-4 text-sm focus:ring-1 focus:ring-[#8B7CFF]/50"
            />
            <PlusCircle className="absolute right-4 top-3.5 text-[#8B7CFF]" size={20} />
          </div>
          
          <input 
            type="text" 
            placeholder="Добавить заметку..." 
            className="w-full bg-white/5 border-none rounded-2xl p-4 text-sm focus:ring-1 focus:ring-[#8B7CFF]/50"
          />
        </div>

        {/* Footer Buttons */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <button className="text-slate-200 font-medium px-4 py-2 hover:bg-white/5 rounded-xl transition-colors">
            Отменить
          </button>
          <button className="px-8 py-3 rounded-full text-white font-bold shadow-lg shadow-[#8B7CFF]/20 transition-transform active:scale-95"
            style={{ background: "var(--brand-gradient)" }}>
            Создать задачу
          </button>
        </div>
      </div>
    </div>
  );
}