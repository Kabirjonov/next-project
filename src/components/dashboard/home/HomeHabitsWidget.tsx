"use client";

import { ChevronUp, Target, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import Link from "next/link";
import { dashboardLinks } from "@/constants/dashboardlinks";

export const HomeHabitsWidget = () => {
    const habitsCount = 0;
    const [isCollapsed, setIsCollapsed] = useState(false); // Widgetni yig'ish uchun

    return (
        <div className={cn(
            "relative bg-[#161922]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 transition-all duration-500 hover:border-white/10 group overflow-hidden",
            isCollapsed ? "max-h-[104px]" : "max-h-[500px]"
        )}>
            {/* Sarlavha qismi */}
            <div className='flex items-center justify-between mb-12'>
                <div className='flex items-center gap-3'>
                    <div className='p-2.5 bg-primary/10 rounded-xl text-primary'>
                        <Target size={22} />
                    </div>
                    <h3 className='text-xl font-semibold text-white/90'>Привычки</h3>
                </div>
                
                {/* Collapse/Expand tugmasi */}
                <button 
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className={cn(
                        'text-white/20 hover:text-white/60 transition-all duration-300',
                        isCollapsed ? 'rotate-180' : 'rotate-0'
                    )}
                >
                    <ChevronUp size={24} />
                </button>
            </div>

            {/* Kontent qismi (Yig'ilganda yashiriladi) */}
            <div className={cn(
                "transition-all duration-500",
                isCollapsed ? "opacity-0 pointer-events-none translate-y-4" : "opacity-100 translate-y-0"
            )}>
                <div className='flex flex-col items-center justify-center py-10'>
                    {habitsCount === 0 ? (
                        /* Empty State */
                        <div className='text-center space-y-6'>
                            <div className='text-white/40 text-lg'>Нет привычек</div>

                            <Link href={dashboardLinks.habits.href} className='flex items-center gap-2 mx-auto text-primary hover:text-primary/80 font-medium transition-all group/btn'>
                                Все привычки
                                <ArrowRight
                                    size={18}
                                    className='group-hover/btn:translate-x-1 transition-transform'
                                />
                            </Link>
                        </div>
                    ) : (
                        /* Odatlar ro'yxati */
                        <div className='w-full grid grid-cols-1 md:grid-cols-2 gap-4'>
                            {/* Har bir odat uchun progress-bar yoki check-button */}
                        </div>
                    )}
                </div>
            </div>

            {/* Hoverda chiqadigan pastki burchakdagi nur (Primary color) */}
            <div className='absolute -bottom-4 -right-4 w-32 h-32 bg-primary/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none' />
        </div>
    );
};