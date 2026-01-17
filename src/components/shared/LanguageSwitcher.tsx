"use client";
import React, { useState, useRef, useEffect } from "react";
import { Globe, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLangStore } from "@/store/useLangStore";

const languages = [
	{ code: "en", name: "English", flag: "🇬🇧" },
	{ code: "ru", name: "Русский", flag: "🇷🇺" },
	{ code: "uz", name: "O'zbek", flag: "🇺🇿" },
] as const;

export const LanguageSwitcher = () => {
	const { currentLang, setLang } = useLangStore();
	const [isOpen, setIsOpen] = useState(false);
	const menuRef = useRef<HTMLDivElement>(null);

	const currentLanguage =
		languages.find(l => l.code === currentLang) || languages[2];

	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (menuRef.current && !menuRef.current.contains(e.target as Node))
				setIsOpen(false);
		};
		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	return (
		<div className='relative' ref={menuRef}>
			<button
				onClick={() => setIsOpen(!isOpen)}
				className='flex items-center gap-2 text-sm font-medium text-white/60 hover:text-white transition-all cursor-pointer'
			>
				<Globe size={18} />
				<span className='flex gap-1'>
					{currentLanguage.flag}{" "}
					<span className='hidden md:block'>{currentLanguage.name}</span>
				</span>
				<ChevronDown
					size={14}
					className={cn("transition-transform", isOpen && "rotate-180")}
				/>
			</button>

			{isOpen && (
				<div className='absolute top-full right-0 mt-3 w-40 bg-[#161922] border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-50 animate-in fade-in zoom-in duration-200 p-1'>
					{languages.map(lng => (
						<button
							key={lng.code}
							onClick={() => {
								setLang(lng.code);
								setIsOpen(false);
							}}
							className={cn(
								"flex items-center gap-3 w-full px-4 py-2.5 text-sm transition-all rounded-xl",
								currentLang === lng.code
									? "bg-primary/20 text-primary"
									: "text-white/60 hover:bg-white/5",
							)}
						>
							<span>{lng.flag}</span> {lng.name}
						</button>
					))}
				</div>
			)}
		</div>
	);
};
