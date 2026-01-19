"use client";
import React, { useState } from 'react';

interface Tab {
  id: string;
  label: string;
  count: number;
}

const TasksBody = () => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs: Tab[] = [
    { id: 'all', label: 'Все', count: 0 },
    { id: 'personal', label: 'Личное', count: 0 },
    { id: 'work', label: 'Работа', count: 0 },
    { id: 'me', label: 'Мне', count: 0 },
    { id: 'others', label: 'Другим', count: 0 },
  ];

  return (
    <div className="w-full p-6 space-y-4">
      {/* Tab navigatsiyasi */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-muted/30 backdrop-blur-sm border border-white/5 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-6 py-2 rounded-lg transition-all duration-200 text-sm font-medium
              ${activeTab === tab.id 
                ? 'bg-secondary text-primary shadow-[var(--glow-primary)]' 
                : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}
            `}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Kontent maydoni */}
      <div className="relative min-h-[200px] w-full rounded-3xl border border-border bg-card/20 backdrop-blur-md flex items-center justify-center overflow-hidden">
        {/* Screenshotdagi o'sha mayin binafsha-ko'k g'ubor (glow) */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        
        <p className="text-muted-foreground/60 text-sm tracking-wide">
          Задачи не найдены
        </p>
      </div>
    </div>
  );
};

export default TasksBody