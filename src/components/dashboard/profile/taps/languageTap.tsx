"use client";

import ProfileLanguageSection from "../langswitch";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const LanguageTap = () => {
	const { t } = useTranslation();
	// Switchlar uchun vaqtinchalik holat (Storega qo'shmaguningizcha)
	const [autoTranslate, setAutoTranslate] = useState(true);
	const [aiTips, setAiTips] = useState(true);

	return (
		<div className='w-full animate-in fade-in slide-in-from-bottom-4 duration-700  '>
			<div className='bg-card border border-white/5 rounded-[2.5rem] p-8 space-y-2 shadow-xl '>
				{/* 1. Til tanlash */}
				<div className='py-4 space-y-4'>
					<label className='text-white text-sm font-medium ml-1'>
						{t('profile.language.interfaceLanguage')}
					</label>
					<ProfileLanguageSection />
				</div>

				<div className='h-[1px] bg-white/5 w-full' />

				{/* 2. Avtomatik tarjima */}
				<SettingSwitch
					title={t('profile.language.autoTranslate')}
					description={t('profile.language.autoTranslateDesc')}
					isEnabled={autoTranslate}
					onToggle={() => setAutoTranslate(!autoTranslate)}
				/>

				<div className='h-[1px] bg-white/5 w-full' />
				{/* 3. AI Maslahatlar */}
				<SettingSwitch
					title={t('profile.language.aiTips')}
					description={t('profile.language.aiTipsDesc')}
					isEnabled={aiTips}
					onToggle={() => setAiTips(!aiTips)}
				/>
			</div>
		</div>
	);
};

// Takrorlanishni oldini olish uchun kichik yordamchi komponent
const SettingSwitch = ({ title, description, isEnabled, onToggle }: any) => (
	<div
		className='flex items-center justify-between py-6 group cursor-pointer'
		onClick={onToggle}
	>
		<div className='space-y-1'>
			<h3 className='text-white font-medium transition-colors group-hover:text-brand-primary-light'>
				{title}
			</h3>
			<p className='text-muted-foreground text-sm'>{description}</p>
		</div>
		<button
			className={`relative inline-flex h-7  w-12 items-center rounded-full transition-all duration-300 ${
				isEnabled ? "bg-brand-purple" : "bg-foreground/10"
			}`}
		>
			<span
				className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform duration-300 ${
					isEnabled ? "translate-x-6" : "translate-x-1"
				}`}
			/>
		</button>
	</div>
);

export default LanguageTap;
