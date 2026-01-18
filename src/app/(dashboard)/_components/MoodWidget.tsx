// src/app/dashboard/_components/MoodWidget.tsx
"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const moods = [
	{ emoji: "😊", label: "Happy", color: "hover:bg-yellow-500/20" },
	{ emoji: "😐", label: "Neutral", color: "hover:bg-blue-500/20" },
	{ emoji: "🧠", label: "Productive", color: "hover:bg-purple-500/20" },
	{ emoji: "⚡", label: "Energetic", color: "hover:bg-orange-500/20" },
];

export const MoodWidget = () => {
	const [selectedMood, setSelectedMood] = useState<number | null>(null);

	return (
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
				{moods.map((mood, index) => (
					<button
						key={index}
						onClick={() => setSelectedMood(index)}
						className={cn(
							"flex-1 aspect-square flex items-center justify-center text-2xl rounded-2xl transition-all duration-300",
							"bg-white/5 border border-white/5",
							mood.color,
							selectedMood === index
								? "bg-primary/20 border-primary/40 scale-110 shadow-[0_0_20px_rgba(139,124,255,0.15)]"
								: "hover:scale-105",
						)}
					>
						{mood.emoji}
					</button>
				))}
			</div>

			{/* Footer Link */}
			<button className='w-full flex items-center justify-center gap-2 text-xs text-primary/60 hover:text-primary transition-colors group'>
				Все варианты
				<ChevronRight
					size={14}
					className='group-hover:translate-x-0.5 transition-transform'
				/>
			</button>
		</div>
	);
};
