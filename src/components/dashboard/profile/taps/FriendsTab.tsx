"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export const FriendsTab = () => {
  const [activeSubTab, setActiveSubTab] = useState("my-friends");

  const subTabs = [
    { id: "my-friends", label: "Мои друзья (0)" },
    { id: "requests", label: "Запросы (0)" },
    { id: "blocked", label: "Заблокированные (0)" },
  ];

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* 1. Qidiruv paneli (Найти друга) */}
      <div className="bg-[#0F1219]/80 border border-white/5 rounded-[1.5rem] p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Search size={20} className="text-white" />
          <h3 className="text-lg font-semibold text-white">Найти друга</h3>
        </div>
        <p className="text-gray-500 text-sm">
          Введите никнейм пользователя для добавления в друзья
        </p>
        
        <div className="flex gap-3 mt-2">
          <div className="relative flex-1 group">
            <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
              <Search size={18} className="text-gray-500 group-focus-within:text-blue-500 transition-colors" />
            </div>
            <input
              type="text"
              placeholder="Введите никнейм..."
              className="w-full bg-[#090B10] border border-white/10 rounded-2xl py-3.5 pl-12 pr-4 text-white placeholder:text-gray-600 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 transition-all"
            />
          </div>
          <button className="bg-gradient-to-r from-[#7B61FF] to-[#3B82F6] hover:opacity-90 text-white px-8 rounded-2xl font-medium flex items-center gap-2 transition-all shadow-lg shadow-blue-500/10">
            <Search size={18} />
            <span>Найти</span>
          </button>
        </div>
      </div>

      {/* 2. Sub-tablar (Moi druzya, Zaprosi...) */}
      <div className="bg-[#0F1219]/80 border border-white/5 rounded-2xl p-1.5 flex gap-1">
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={cn(
              "flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-300",
              activeSubTab === tab.id
                ? "bg-[#161B22] text-white shadow-sm"
                : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 3. Bo'sh holat (Empty State) */}
      <div className="bg-[#0F1219]/80 border border-white/5 rounded-[1.5rem] py-20 flex flex-col items-center justify-center text-center space-y-2">
        <p className="text-gray-300 font-medium">У вас пока нет друзей</p>
        <p className="text-gray-500 text-sm italic font-light">
          Найдите друзей по их никнейму!
        </p>
      </div>
    </div>
  );
};