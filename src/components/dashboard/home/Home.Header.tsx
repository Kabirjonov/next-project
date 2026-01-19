"use client"
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Moon, Heart, Calendar, BarChart2, 
  History, Sun, Wind, CloudSnow 
} from 'lucide-react';
import { useUserStore } from '@/store/user.store';

export const HomeHeader = () => {
  const [greeting, setGreeting] = useState('');
  const [currentDate, setCurrentDate] = useState('');
const {user} = useUserStore();
if(!user) return null;
useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hour = now.getHours();
      
      // Salomlashish mantiqi
      if (hour >= 5 && hour < 12) setGreeting('Доброе утро');
      else if (hour >= 12 && hour < 18) setGreeting('Добрый день');
      else if (hour >= 18 && hour < 22) setGreeting('Добрый вечер');
      else setGreeting('Доброй ночи');

      const options: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long' 
      };
      setCurrentDate(now.toLocaleDateString('ru-RU', options));
    };

    updateTime();
    const timer = setInterval(updateTime, 60000); // Har minutda yangilanadi
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full flex items-center justify-between py-4 px-6 max-w-5xl mx-auto">
      
      {/* CHAP QISM: Profil va Salomlashish */}
      <div className="flex items-center gap-4">
        <Link href="/profile" className="relative group">
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg border-2 border-white/10 group-hover:scale-105 transition-transform">
            A
          </div>
          <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-[#060608]" />
        </Link>
        
        <div className="flex flex-col">
          <Link href="/profile" className="hover:text-indigo-400 transition-colors">
            <h1 className="text-xl font-bold text-white leading-tight">
              {greeting}, {user?.name}!
            </h1>
          </Link>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Calendar size={12} className="text-slate-600" />
            <span className="capitalize">{currentDate}</span>
          </div>
        </div>
      </div>

      {/* O'RTA QISM: Progress Stats */}
      <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5">
        <div className="p-1.5 bg-indigo-500/10 rounded-full text-indigo-400">
          <BarChart2 size={14} />
        </div>
        <div className="flex gap-4 text-[10px] font-bold tracking-wider uppercase">
          <div className="flex flex-col">
            <span className="text-slate-500">Сегодня</span>
            <span className="text-white">0%</span>
          </div>
          <div className="w-[1px] h-6 bg-white/10 self-center" />
          <div className="flex flex-col">
            <span className="text-slate-500">Неделя</span>
            <span className="text-white">0%</span>
          </div>
        </div>
      </div>

      {/* O'NG QISM: Asboblar va Ob-havo */}
      <div className="flex items-center gap-6">
        {/* Tool Icons */}
        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/5">
          {[Moon, Heart, Calendar, BarChart2, History, Sun].map((Icon, idx) => (
            <button key={idx} className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-white/5 rounded-xl transition-all">
              <Icon size={18} />
            </button>
          ))}
        </div>

        {/* Static Weather */}
        <div className="flex items-center gap-2 text-slate-300">
          <div className="flex items-center gap-1">
            <Wind size={18} className="text-sky-400" />
            <span className="font-bold text-lg">2°</span>
          </div>
          <div className="flex flex-col leading-none text-[10px] font-medium text-slate-500">
            <CloudSnow size={12} className="mb-0.5" />
            <span>Snow</span>
          </div>
        </div>
      </div>

    </div>
  );
};