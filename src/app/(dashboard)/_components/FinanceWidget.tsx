// src/app/dashboard/_components/FinanceWidget.tsx
"use client";

import React, { useState } from "react";
import { ChevronUp, Wallet, Eye, EyeOff, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const FinanceWidget = () => {
	const [isHidden, setIsHidden] = useState(false);

	return (
		<div className='bg-[#161922]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-6 transition-all hover:border-white/10 group'>
			{/* Header */}
			<div className='flex items-center justify-between mb-6'>
				<div className='flex items-center gap-2'>
					<div className='p-1.5 bg-emerald-500/10 rounded-lg text-emerald-500'>
						<Wallet size={18} />
					</div>
					<h3 className='text-sm font-medium text-white/90'>Финансы</h3>
				</div>
				<button className='text-white/20 hover:text-white/60 transition-colors'>
					<ChevronUp size={20} />
				</button>
			</div>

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

				{/* Yashil yorqin nuqtalar (Glow Dots) */}
				<div className='flex items-center gap-1.5 h-6'>
					{isHidden ? (
						<span className='text-xl font-bold text-white/20 tracking-widest'>
							••••••
						</span>
					) : (
						<div className='flex gap-1.5'>
							{[1, 2, 3, 4, 5, 6].map(dot => (
								<div
									key={dot}
									className='w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)] animate-pulse'
									style={{ animationDelay: `${dot * 150}ms` }}
								/>
							))}
						</div>
					)}
				</div>
			</div>

			{/* Statistika ko'rsatkichi */}
			<div className='pt-5 border-t border-white/5'>
				<div className='flex items-center justify-between'>
					<div className='flex items-center gap-2 text-emerald-400/80'>
						<span className='text-lg'>↗</span>
						<span className='text-sm font-medium'>0 / мес</span>
					</div>

					<button className='text-[10px] text-white/20 hover:text-white/50 uppercase tracking-widest flex items-center gap-1 transition-colors'>
						Все финансы <ChevronRight size={12} />
					</button>
				</div>
			</div>

			{/* Hoverda chiqadigan pastki gradient nur */}
			<div className='absolute -bottom-4 -right-4 w-24 h-24 bg-emerald-500/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity' />
		</div>
	);
};
