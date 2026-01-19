"use client";

import { useState } from "react";
import { Plus, ChevronDown, FileText, Sparkles, BookOpen } from "lucide-react";

export default function NotesButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block text-left">
      {/* Asosiy Tugma */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-6 py-2.5 rounded-full text-white font-medium transition-all hover:opacity-90 active:scale-95"
        style={{ background: "var(--brand-gradient)" }}
      >
        <Plus size={20} />
        <span>Создать</span>
        <ChevronDown size={18} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown Menyusi */}
      {isOpen && (
        <div className="absolute left-0 mt-2 w-56 rounded-2xl border border-white/10 bg-[#0d1117]/95 backdrop-blur-xl shadow-2xl p-2 z-50 animate-in fade-in zoom-in duration-200">
          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-white/5 text-slate-200 transition-colors">
            <FileText size={18} className="text-slate-400" />
            <span className="text-sm">Создать заметку</span>
          </button>
          
          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-white/5 text-slate-200 transition-colors">
            <Sparkles size={18} className="text-slate-400" />
            <span className="text-sm">Создать мечту</span>
          </button>
          
          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-white/5 text-slate-200 transition-colors">
            <BookOpen size={18} className="text-slate-400" />
            <div className="flex flex-col items-start">
              <span className="text-sm">Добавить</span>
              <span className="text-sm">воспоминание</span>
            </div>
          </button>
        </div>
      )}
    </div>
  );
}