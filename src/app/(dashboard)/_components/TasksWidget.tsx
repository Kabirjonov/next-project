// src/app/dashboard/_components/TasksWidget.tsx
"use client";

import React from "react";
import { ChevronUp, CheckSquare, Plus, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export const TasksWidget = () => {
	// Haqiqiy loyihada vazifalar sonini store'dan olasiz
	const tasksCount = 0;

	return (
		<div className='bg-[#161922]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 overflow-hidden transition-all hover:border-white/10 group'>
			{/* Sarlavha qismi */}
			<div className='flex items-center justify-between mb-12'>
				<div className='flex items-center gap-3'>
					<div className='p-2.5 bg-primary/10 rounded-xl text-primary'>
						<CheckSquare size={22} />
					</div>
					<h3 className='text-xl font-semibold text-white/90'>
						Задачи сегодня
					</h3>
				</div>
				<button className='text-white/20 hover:text-white/60 transition-colors'>
					<ChevronUp size={24} />
				</button>
			</div>

			{/* Kontent qismi */}
			<div className='flex flex-col items-center justify-center py-10'>
				{tasksCount === 0 ? (
					/* Empty State (Vazifa yo'q holatda) */
					<div className='text-center space-y-6'>
						<div className='relative inline-block'>
							{/* Rasmdagi bayramona illustratsiya o'rniga emoji va glow effekt */}
							<span className='text-5xl animate-bounce inline-block'>🎉</span>
							<div className='absolute inset-0 bg-primary/20 blur-3xl rounded-full -z-10' />
						</div>

						<div className='space-y-2'>
							<p className='text-white/40 text-lg'>Нет задач на сегодня</p>
							<button className='flex items-center gap-2 mx-auto text-primary hover:text-primary/80 font-medium transition-all group/btn'>
								Все задачи
								<ArrowRight
									size={18}
									className='group-hover/btn:translate-x-1 transition-transform'
								/>
							</button>
						</div>
					</div>
				) : (
					/* Vazifalar ro'yxati (bu yerda map qilinadi) */
					<div className='w-full space-y-4'>
						{/* Vazifa kartalari bu yerga keladi */}
					</div>
				)}
			</div>

			{/* Hoverda chiqadigan nozik nurli effekt */}
			<div className='absolute -bottom-10 -left-10 w-40 h-40 bg-primary/5 blur-[100px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity' />
		</div>
	);
};
