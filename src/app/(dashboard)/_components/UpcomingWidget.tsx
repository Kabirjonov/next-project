// src/app/dashboard/_components/UpcomingWidget.tsx
"use client";

import React from "react";
import { ChevronUp, Calendar, ChevronRight } from "lucide-react";

export const UpcomingWidget = () => {
	// Haftalik voqealar soni (real loyihada backend'dan keladi)
	const eventsCount = 0;

	return (
		<div className='bg-[#161922]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-6 transition-all hover:border-white/10 group'>
			{/* Header */}
			<div className='flex items-center justify-between mb-8'>
				<div className='flex items-center gap-2'>
					<div className='p-1.5 bg-orange-500/10 rounded-lg text-orange-500'>
						<Calendar size={18} />
					</div>
					<h3 className='text-sm font-medium text-white/90'>Предстоящее</h3>
				</div>
				<button className='text-white/20 hover:text-white/60 transition-colors'>
					<ChevronUp size={20} />
				</button>
			</div>

			{/* Kontent qismi */}
			<div className='flex flex-col items-center justify-center py-6 min-h-[120px]'>
				{eventsCount === 0 ? (
					/* Empty State - Skrinshotdagi kabi */
					<p className='text-sm text-white/20 text-center font-light'>
						Нет событий на неделе
					</p>
				) : (
					/* Voqealar ro'yxati mavjud bo'lsa */
					<div className='w-full space-y-3'>
						{/* Voqea kartalari bu yerga keladi */}
					</div>
				)}
			</div>

			{/* Footer Link */}
			<div className='mt-4 pt-4 border-t border-white/5'>
				<button className='w-full flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-white/20 hover:text-white/50 transition-colors group'>
					Календарь
					<ChevronRight
						size={12}
						className='group-hover:translate-x-0.5 transition-transform'
					/>
				</button>
			</div>
		</div>
	);
};
