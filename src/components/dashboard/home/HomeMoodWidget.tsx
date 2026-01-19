"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronRight, X, Search } from "lucide-react";
import { cn } from "@/lib/utils";

// Mood ma'lumotlari
const mainMoods = [
    { emoji: "😊", label: "Happy", color: "hover:bg-yellow-500/20" },
    { emoji: "😐", label: "Neutral", color: "hover:bg-blue-500/20" },
    { emoji: "🧠", label: "Productive", color: "hover:bg-purple-500/20" },
    { emoji: "⚡", label: "Energetic", color: "hover:bg-orange-500/20" },
];

const allMoods = [
    { emoji: "😊", label: "Happy" }, { emoji: "😐", label: "Neutral" },
    { emoji: "🧠", label: "Productive" }, { emoji: "⚡", label: "Energetic" },
    { emoji: "😴", label: "Tired" }, { emoji: "🤯", label: "Stressed" },
    { emoji: "🥳", label: "Celebratory" }, { emoji: "🥺", label: "Sad" },
    { emoji: "🔥", label: "Motivated" }, { emoji: "🤔", label: "Thoughtful" },
];

export const HomeMoodWidget = () => {
    const [selectedMood, setSelectedMood] = useState<number | null>(null);
    const [isAllOptionsOpen, setIsAllOptionsOpen] = useState(false);

    // Emoji tanlanganda modalni ochish (optional) yoki shunchaki tanlash
    const handleMoodSelect = (index: number) => {
        setSelectedMood(index);
        setIsAllOptionsOpen(true); // Icon bosilsa ham oyna ochilishi uchun
    };

    return (
        <>
            <div className='bg-[#161922]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-6 transition-all hover:border-white/10'>
                {/* Header */}
                <div className='flex items-center justify-between mb-8'>
                    <h3 className='text-sm font-medium text-white/70'>
                        Как вы себя чувствуете?
                    </h3>
                    <button className='text-white/20 hover:text-white/60 transition-colors'>
                        <ChevronUp size={20} />
                    </button>
                </div>

                {/* Mood Icons Grid */}
                <div className='flex items-center justify-between gap-2 mb-8'>
                    {mainMoods.map((mood, index) => (
                        <button
                            key={index}
                            onClick={() => handleMoodSelect(index)}
                            className={cn(
                                "flex-1 aspect-square flex items-center justify-center text-2xl rounded-2xl transition-all duration-300",
                                "bg-white/5 border border-white/5",
                                mood.color,
                                selectedMood === index
                                    ? "bg-indigo-500/20 border-indigo-500/40 scale-110 shadow-[0_0_20px_rgba(99,102,241,0.2)]"
                                    : "hover:scale-105",
                            )}
                        >
                            {mood.emoji}
                        </button>
                    ))}
                </div>

                {/* Footer Link */}
                <button 
                    onClick={() => setIsAllOptionsOpen(true)}
                    className='w-full flex items-center justify-center gap-2 text-xs text-indigo-400/60 hover:text-indigo-400 transition-colors group'
                >
                    Все варианты
                    <ChevronRight
                        size={14}
                        className='group-hover:translate-x-0.5 transition-transform'
                    />
                </button>
            </div>

            {/* FULL OPTIONS MODAL */}
            {isAllOptionsOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
                    <div className="relative w-full max-w-md bg-[#0c0c10] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl animate-in zoom-in-95">
                        <button 
                            onClick={() => setIsAllOptionsOpen(false)}
                            className="absolute top-6 right-6 text-slate-500 hover:text-white p-2"
                        >
                            <X size={20} />
                        </button>

                        <h3 className="text-xl font-bold text-white mb-2">Настроение</h3>
                        <p className="text-sm text-slate-500 mb-8">Выберите ваше текущее состояние</p>

                        {/* Search in modal (ixtiyoriy) */}
                        <div className="relative mb-6">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                            <input 
                                placeholder="Поиск настроения..." 
                                className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-4 text-sm outline-none focus:border-indigo-500/50"
                            />
                        </div>

                        {/* Full Mood Grid */}
                        <div className="grid grid-cols-4 gap-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                            {allMoods.map((mood, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        // Bu yerda tanlash mantiqi bo'ladi
                                        setIsAllOptionsOpen(false);
                                    }}
                                    className="flex flex-col items-center gap-2 p-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-indigo-500/20 hover:border-indigo-500/40 transition-all group"
                                >
                                    <span className="text-2xl group-hover:scale-125 transition-transform">{mood.emoji}</span>
                                    <span className="text-[10px] text-slate-500 group-hover:text-white uppercase font-bold tracking-tighter">
                                        {mood.label}
                                    </span>
                                </button>
                            ))}
                        </div>

                        <button 
                            onClick={() => setIsAllOptionsOpen(false)}
                            className="w-full mt-8 py-4 rounded-2xl bg-indigo-600 text-white font-bold hover:bg-indigo-500 transition-all active:scale-95"
                        >
                            Готово
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};