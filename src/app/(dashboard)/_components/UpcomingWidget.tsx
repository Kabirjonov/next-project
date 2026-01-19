"use client";

import React, { useState } from "react";
import { ChevronUp, Calendar, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const UpcomingWidget = () => {
    // Haftalik voqealar soni (real loyihada backend'dan keladi)
    const [eventsCount, setEventsCount] = useState(0);
    const [isCollapsed, setIsCollapsed] = useState(false); // Widgetni yig'ish uchun
    
    return (
        <div className={cn(
            "relative bg-[#161922]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-6 transition-all duration-500 hover:border-white/10 group overflow-hidden",
            isCollapsed ? "max-h-[88px]" : "max-h-[400px]"
        )}>
            {/* Header */}
            <div className='flex items-center justify-between mb-8'>
                <div className='flex items-center gap-2'>
                    <div className='p-1.5 bg-orange-500/10 rounded-lg text-orange-500'>
                        <Calendar size={18} />
                    </div>
                    <h3 className='text-sm font-medium text-white/90'>Предстоящее</h3>
                </div>
                
                {/* Collapse/Expand tugmasi */}
                <button 
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className={cn(
                        'text-white/20 hover:text-white/60 transition-all duration-300',
                        isCollapsed ? 'rotate-180' : 'rotate-0'
                    )}
                >
                    <ChevronUp size={20} />
                </button>
            </div>

            {/* Kontent qismi (Yig'ilganda yashiriladi) */}
            <div className={cn(
                "transition-all duration-500",
                isCollapsed ? "opacity-0 pointer-events-none translate-y-4" : "opacity-100 translate-y-0"
            )}>
                <div className='flex flex-col items-center justify-center py-6 min-h-[120px]'>
                    {eventsCount === 0 ? (
                        /* Empty State */
                        <div className="flex flex-col items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/5">
                                <Calendar size={16} className="text-white/10" />
                            </div>
                            <p className='text-sm text-white/20 text-center font-light italic'>
                                Нет событий на неделе
                            </p>
                        </div>
                    ) : (
                        /* Voqealar ro'yxati mavjud bo'lsa (misol tariqasida) */
                        <div className='w-full space-y-3 text-white/50 text-xs text-center'>
                             {/* Bu yerga map qilinadi */}
                             Список событий
                        </div>
                    )}
                </div>

                {/* Footer Link */}
                <div className='mt-4 pt-4 border-t border-white/5'>
                    <button className='w-full flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-white/20 hover:text-white/50 transition-colors group/btn'>
                        Календарь
                        <ChevronRight
                            size={12}
                            className='group-hover/btn:translate-x-0.5 transition-transform'
                        />
                    </button>
                </div>
            </div>

            {/* Hoverda chiqadigan pastki gradient nur (Orange variant) */}
            <div className='absolute -bottom-4 -right-4 w-24 h-24 bg-orange-500/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none' />
        </div>
    );
};