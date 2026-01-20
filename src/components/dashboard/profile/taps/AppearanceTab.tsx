"use client";
import { Trophy, Lock } from "lucide-react";
import { useTranslation } from "react-i18next";

const AchievementTab = () => {
	const { t } = useTranslation();
	const achievements = t("profile.achievements.items", { returnObjects: true });
	return (
		<div className='bg-card border border-white/5 rounded-[2.5rem] p-8 space-y-8 shadow-2xl'>
			{/* Header */}
			<div className='space-y-2 '>
				<div className='flex items-center gap-3'>
					<Trophy className='w-6 h-6 text-brand-primary' />
					<h2 className='text-2xl font-semibold text-white'>
						{t("profile.achievements.title")}
					</h2>
				</div>
				{/* <p className="text-muted-foreground text-sm font-medium">
          {unlockedCount} из {totalAchievements} разблокировано
        </p> */}
			</div>

			{/* Achievements Grid */}
			<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
				{achievements.map((item, index) => (
					<div
						key={index}
						className='group relative  border border-white/5 rounded-3xl p-6 flex flex-col items-center justify-center text-center transition-all duration-300hover:border-brand-primary/30 hover:scale-[1.02] cursor-pointer'
					>
						{/* Lock Icon with Hover Effect */}
						<div className='mb-4 p-4 bg-black/20 rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3'>
							<Lock className='w-8 h-8 text-muted-foreground transition-colors duration-300 group-hover:text-brand-primary-light' />
						</div>

						{/* Text Content */}
						<h3 className='text-white font-semibold mb-1 transition-colors duration-300 group-hover:text-brand-primary-light'>
							{item.title}
						</h3>
						<p className='text-xs text-muted-foreground leading-relaxed'>
							{item.description}
						</p>

						{/* Subtle Glow on hover */}
						<div className='absolute inset-0 rounded-3xl bg-gradient-to-b from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300' />
					</div>
				))}
			</div>

			<div className='pt-4 flex flex-col items-center space-y-2'>
				<p className='text-gray-400 text-sm text-center'>
					{t("profile.achievements.lockMessage")}
				</p>
			</div>
		</div>
	);
};

export default AchievementTab;
