// src/app/dashboard/_components/HabitsWidget.tsx
"use client";

import { ChevronUp, Target, ArrowRight } from "lucide-react";

export const HabitsWidget = () => {
	// Odatlar soni (store'dan olinadi)
	const habitsCount = 0;

	return (
		<div className='bg-[#161922]/40 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-8 transition-all hover:border-white/10 group'>
			{/* Sarlavha qismi */}
			<div className='flex items-center justify-between mb-12'>
				<div className='flex items-center gap-3'>
					<div className='p-2.5 bg-primary/10 rounded-xl text-primary'>
						<Target size={22} />
					</div>
					<h3 className='text-xl font-semibold text-white/90'>Привычки</h3>
				</div>
				<button className='text-white/20 hover:text-white/60 transition-colors'>
					<ChevronUp size={24} />
				</button>
			</div>

			{/* Kontent qismi */}
			<div className='flex flex-col items-center justify-center py-10'>
				{habitsCount === 0 ? (
					/* Empty State */
					<div className='text-center space-y-6'>
						<div className='text-white/40 text-lg'>Нет привычек</div>

						<button className='flex items-center gap-2 mx-auto text-primary hover:text-primary/80 font-medium transition-all group/btn'>
							Все привычки
							<ArrowRight
								size={18}
								className='group-hover/btn:translate-x-1 transition-transform'
							/>
						</button>
					</div>
				) : (
					/* Odatlar ro'yxati */
					<div className='w-full grid grid-cols-1 md:grid-cols-2 gap-4'>
						{/* Har bir odat uchun progress-bar yoki check-button */}
					</div>
				)}
			</div>
		</div>
	);
};
