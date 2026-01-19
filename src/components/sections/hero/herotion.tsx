"use client";

export default function Herotion() {
	return (
		<section className='bg-secondary'>
			<div className='container mx-auto '>
				<div className='grid grid-cols-2 md:grid-cols-4 gap-12 max-w-5xl mx-auto py-16 border-t border-white/5'>
					{[
						{ label: "Features", value: "12+" },
						{ label: "AI Help", value: "24/7" },
						{ label: "Free", value: "100%" },
						{ label: "Possibilities", value: "∞" },
					].map((stat, index) => (
						<div
							key={index}
							className='flex flex-col items-center gap-2 group cursor-default'
						>
							<span className='text-3xl md:text-5xl font-bold text-transparent bg-clip-text transition-all duration-300 group-hover:scale-110' style={{backgroundImage: 'var(--brand-gradient)'}}>
								{stat.value}
							</span>
							<span className='text-xs md:text-sm text-white/30 uppercase tracking-[0.2em] font-semibold'>
								{stat.label}
							</span>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
