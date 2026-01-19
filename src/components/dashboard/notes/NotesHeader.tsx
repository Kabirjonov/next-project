"use client";

import { useState } from "react";
import { Search, LayoutGrid, List, FileText, Sparkles, BookOpen, Plus, ChevronDown } from "lucide-react";

const tabs = [
  { id: "notes", label: "Заметки", icon: FileText },
  { id: "dreams", label: "Мечты", icon: Sparkles },
  { id: "book", label: "Книга жизни", icon: BookOpen },
];

export default function NotesHeader() {
  const [activeTab, setActiveTab] = useState("notes");
  const [viewMode, setViewMode] = useState("grid"); // grid yoki list

  return (
    <div className="w-fullp-6 space-y-8">
      {/* Yuqori qism: Sarlavha va Create tugmasi */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-semibold text-white tracking-tight">
          {tabs.find((t) => t.id === activeTab)?.label}
        </h1>

        <button
          className="flex items-center gap-2 px-6 py-2.5 rounded-full text-white font-medium transition-all hover:opacity-90 active:scale-95 shadow-lg shadow-[#8B7CFF]/20"
          style={{ background: "var(--brand-gradient)" }}
        >
          <Plus size={20} />
          <span>Создать</span>
          <ChevronDown size={18} />
        </button>
      </div>

      {/* Pastki qism: Tablar, Search va View switcher */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        
        {/* Dinamik Tablar */}
        <div className="flex items-center p-1 bg-white/5 border border-white/5 rounded-2xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? "bg-[#161b22] text-white shadow-xl"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              }`}
            >
              <tab.icon size={16} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* O'ng tomon: Qidiruv va Rejimlar */}
        <div className="flex items-center gap-3">
          {/* Qidiruv inputi */}
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-[#8B7CFF] transition-colors" size={18} />
            <input
              type="text"
              placeholder="Поиск..."
              className="w-64 bg-white/5 border border-white/5 rounded-2xl py-2.5 pl-11 pr-4 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-[#8B7CFF]/50 focus:bg-white/10 transition-all placeholder:text-slate-500"
            />
          </div>

          {/* Grid/List almashlagichi */}
          <div className="flex items-center p-1 bg-white/5 border border-white/5 rounded-2xl">
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded-xl transition-all ${
                viewMode === "grid" ? "bg-[#1e232b] text-[#8B7CFF]" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <LayoutGrid size={20} />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded-xl transition-all ${
                viewMode === "list" ? "bg-[#1e232b] text-[#8B7CFF]" : "text-slate-500 hover:text-slate-300"
              }`}
            >
              <List size={20} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}