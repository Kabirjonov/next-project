"use client";

import React, { useState } from "react";
import { ChevronUp, Wallet, Eye, EyeOff, ChevronRight, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { dashboardLinks } from "@/constants/dashboardlinks";
import Link from "next/link";
export const FinanceWidget = () => {
    const [isHidden, setIsHidden] = useState(false);
    const [isCollapsed, setIsCollapsed] = useState(false); // Widgetni yig'ish uchun

    return (
        <div className={cn(
            "relative bg-[#161922]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-6 transition-all duration-500 hover:border-white/10 group overflow-hidden",
            isCollapsed ? "max-h-[88px]" : "max-h-[400px]"
        )}>
            {/* Header */}
            <div className='flex items-center justify-between mb-6'>
                <div className='flex items-center gap-2'>
                    <div className='p-1.5 bg-emerald-500/10 rounded-lg text-emerald-500'>
                        <Wallet size={18} />
                    </div>
                    <h3 className='text-sm font-medium text-white/90'>Финансы</h3>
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

            {/* Dinamik Content (Yig'ilganda bu qism ko'rinmaydi) */}
            <div className={cn(
                "transition-all duration-500 space-y-4",
                isCollapsed ? "opacity-0 pointer-events-none translate-y-4" : "opacity-100 translate-y-0"
            )}>
                {/* Balans qismi */}
                <div className='space-y-4 mb-8'>
                    <div className='flex items-center justify-between'>
                        <span className='text-xs text-white/30 uppercase tracking-wider'>
                            Баланс
                        </span>
                        <button
                            onClick={() => setIsHidden(!isHidden)}
                            className='text-white/20 hover:text-white/50 transition-colors'
                        >
                            {isHidden ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                    </div>

                    {/* Yashil yorqin nuqtalar (Glow Dots) yoki Raqam */}
                    <div className='flex items-center gap-1.5 h-6'>
                        {isHidden ? (
                            <div className='flex gap-1.5'>
                                {[1, 2, 3, 4, 5, 6].map(dot => (
                                    <div
                                        key={dot}
                                        className='w-2.5 h-2.5 rounded-full bg-white/10'
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className='flex items-center gap-1.5'>
                                <span className="text-2xl font-bold text-white tracking-tight">0</span>
                                <span className="text-sm text-white/40 font-medium">сум</span>
                            </div>
                        )}
                    </div>
                </div>

                <div className='pt-5 border-t border-white/5'>
                    <div className='flex items-center justify-between'>
                        <div className='flex items-center gap-2 text-emerald-400/80'>
                            <TrendingUp size={16} />
                            <span className='text-sm font-medium tracking-tight'>0 / мес</span>
                        </div>

                        <Link href={dashboardLinks.finance.href} className='text-[10px] text-white/20 hover:text-white/50 uppercase tracking-widest flex items-center gap-1 transition-colors group/btn'>
                            Все финансы 
                            <ChevronRight size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Hoverda chiqadigan pastki gradient nur */}
            <div className='absolute -bottom-4 -right-4 w-24 h-24 bg-emerald-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none' />
        </div>
    );
};