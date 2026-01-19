"use client";
import React, { useState } from "react";
import { useLangStore } from "@/store/lang.store"; // Sizning store
import { languages } from "@/constants/lang"; // Sizning konstantangiz
import { ChevronDown, Check } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function ProfileLanguageSection() {
	const { currentLang, setLang } = useLangStore();
	const [langOpen, setLangOpen] = useState(false);
	const { t } = useTranslation();

	// Hozirgi tanlangan til obyektini topish
	const selectedLang =
		languages.find(l => l.code === currentLang) || languages[0];

	return (
		<div className='space-y-2 relative'>
			<label className='text-sm text-gray-400'>{t("interface_language")}</label>

			{/* Asosiy Selector Tugmasi */}
			<button
				onClick={() => setLangOpen(!langOpen)}
				className={`w-full flex justify-between items-center bg-[#0F1219] border p-4 rounded-2xl hover:bg-[#1c2128] transition-all ${
					langOpen
						? "border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.15)]"
						: "border-white/10"
				}`}
			>
				<span className='flex items-center gap-3'>
					<span className='text-xl'>{selectedLang.flag}</span>
					<span className='text-white font-medium'>{selectedLang.name}</span>
				</span>
				<ChevronDown
					className={`transition-transform duration-300 ${langOpen ? "rotate-180" : ""}`}
					size={20}
				/>
			</button>

			{/* Dropdown Menu */}
			{langOpen && (
				<>
					{/* Ekranning istalgan joyini bosganda yopilishi uchun overlay */}
					<div
						className='fixed inset-0 z-40'
						onClick={() => setLangOpen(false)}
					/>

					<div className='absolute z-50 w-full mt-2 bg-[#0F1219] border border-white/10 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200'>
						{languages.map(lang => (
							<button
								key={lang.code}
								onClick={() => {
									setLang(lang.code); // Store'dagi setLang ishlatiladi
									setLangOpen(false);
								}}
								className='w-full flex justify-between items-center px-6 py-4 hover:bg-white/5 transition-colors group'
							>
								<span className='flex items-center gap-3'>
									<span className='text-xl group-hover:scale-110 transition-transform'>
										{lang.flag}
									</span>
									<span
										className={`${currentLang === lang.code ? "text-white" : "text-gray-400"}`}
									>
										{lang.name}
									</span>
								</span>

								{currentLang === lang.code && (
									<Check size={18} className='text-purple-500' />
								)}
							</button>
						))}
					</div>
				</>
			)}
		</div>
	);
}
