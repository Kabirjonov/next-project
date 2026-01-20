"use client";
import { DEFAULT_SUGGESTIONS } from "@/constants/suggestions";
import { Sparkles } from "lucide-react";

interface ChatControllerProps {
	onSuggestionClick: (text: string) => void;
}

export default function ChatLandingProps({
	onSuggestionClick,
}: ChatControllerProps) {
	return (
		<div className='flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in duration-500'>
			<div className='relative group'>
				<div className='absolute -inset-4 bg-brand-purple/20 rounded-full blur-2xl group-hover:bg-brand-purple/30 transition-all'></div>
				<div className='relative flex items-center justify-center w-20 h-20 bg-secondary border border-glass-border rounded-3xl text-brand-purple shadow-2xl'>
					<Sparkles size={40} />
				</div>
			</div>

			{/* Matnlar */}
			<div className='space-y-3'>
				<h1 className='text-3xl font-bold text-foreground'>Привет! Я Алекс</h1>
				<p className='text-muted-foreground max-w-md leading-relaxed'>
					Могу управлять задачами, привычками, финансами и помогать планировать
					день
				</p>
			</div>

			{/* Default Savollar (Chips) */}
			<div className='flex flex-wrap justify-center gap-3 max-w-2xl'>
				{DEFAULT_SUGGESTIONS.map(item => (
					<button
						key={item.id}
						onClick={() => onSuggestionClick(item.value)}
						className='px-5 py-2.5 bg-secondary/40 border border-glass-border rounded-full text-sm text-foreground/80 hover:bg-secondary hover:border-brand-purple/50 hover:text-white transition-all duration-200 glass-card active:scale-95'
					>
						{item.label}
					</button>
				))}
			</div>
		</div>
	);
}
