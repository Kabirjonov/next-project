"use client";

import React, { useState } from "react";
import { useUserStore } from "@/store/user.store";
import {
	Moon,
	LogOut,
	Edit3,
	Camera,
	Settings,
	Users,
	Laptop,
	Trophy,
	Volume2,
	Globe,
	Send,
	ShieldCheck,
} from "lucide-react";
import ProfileLanguageSection from "../profile/langswitch";

export default function ProfilePage() {
	const { user, logout } = useUserStore();
	const [activeTab, setActiveTab] = useState("Общие");
	const [theme, setTheme] = useState("Dark");

	const tabs = [
		{ name: "Общие", icon: <Settings size={16} /> },
		{ name: "Друзья", icon: <Users size={16} /> },
		{ name: "Устройства", icon: <Laptop size={16} /> },
		{ name: "Достижения", icon: <Trophy size={16} /> },
		{ name: "Звук", icon: <Volume2 size={16} /> },
		{ name: "Язык", icon: <Globe size={16} /> },
		{ name: "Telegram", icon: <Send size={16} /> },
		{ name: "Безопасность", icon: <ShieldCheck size={16} /> },
	];

	const themes = [
		{ name: "Light", color: "bg-white" },
		{ name: "Dark", color: "bg-[#0F1219] border-blue-500" },
		{ name: "Calm Blue", color: "bg-[#E6EFFF]" },
		{ name: "Forest Green", color: "bg-[#F0FFF4]" },
	];

	return (
		<div className=' pt-8 pb-20 text-white animate-in fade-in duration-500'>
			<div className='flex justify-between items-center mb-2'>
				<div>
					<h1 className='text-3xl font-bold'>Профиль</h1>
					<p className='text-gray-400 text-sm'>
						Управление аккаунтом и настройками
					</p>
				</div>
				<div className='flex gap-3'>
					<button className='p-2 hover:bg-white/5 rounded-lg transition-colors'>
						<Moon size={20} />
					</button>
					<button
						onClick={() => logout()}
						className='flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl transition-all'
					>
						<LogOut size={18} />
						<span>Выйти</span>
					</button>
				</div>
			</div>

			{/* 2. USER INFO CARD */}
			<div className=' border border-white/5 rounded-[2rem] p-8 mb-6 mt-8 relative group'>
				<div className='flex items-center gap-6'>
					<div className='relative'>
						<div className='w-24 h-24 bg-[#21262D] rounded-full flex items-center justify-center text-3xl font-bold border-2 border-white/5'>
							{user?.initial || "A"}
						</div>
						<button className='absolute bottom-0 right-0 p-2 bg-[#21262D] border border-white/10 rounded-full hover:bg-blue-500 transition-colors'>
							<Camera
								size={14}
								className='text-primary cursor-pointer hover:scale-110'
							/>
						</button>
					</div>

					<div className='flex-1'>
						<div className='flex items-center gap-2 mb-1'>
							<h2 className='text-2xl font-semibold'>{user?.name || "asd"}</h2>
							<Edit3
								size={14}
								className='text-primary cursor-pointer hover:scale-110'
							/>
						</div>
						<p className='text-gray-400 mb-2'>{user?.email}</p>
						<div className='flex items-center gap-2 text-sm text-gray-500'>
							<span>
								Никнейм:{" "}
								<span className='text-white font-bold'>@не установлен</span>
							</span>
							<Edit3
								size={14}
								className='text-primary cursor-pointer hover:scale-110'
							/>
						</div>
					</div>
				</div>
				<div className='flex justify-between items-center mt-6  '>
					<span>Нет описания</span>
					<Edit3
						size={14}
						className='text-primary cursor-pointer hover:scale-110'
					/>
				</div>
			</div>

			{/* 3. SETTINGS TABS */}
			<div className='bg-[#161B22]/50 border border-white/5 rounded-[1.5rem] p-2 mb-8 flex flex-wrap gap-1'>
				{tabs.map(tab => (
					<button
						key={tab.name}
						onClick={() => setActiveTab(tab.name)}
						className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm transition-all ${
							activeTab === tab.name
								? "bg-white/10 text-white shadow-lg"
								: "text-gray-500 hover:text-gray-300"
						}`}
					>
						{tab.icon}
						{tab.name}
					</button>
				))}
			</div>

			{/* 4. APPEARANCE SECTION */}
			<div className='bg-[#161B22]/50 border border-white/5 rounded-[2.5rem] p-8'>
				<h3 className='text-xl font-semibold mb-6'>Внешний вид</h3>

				<div className='mb-8'>
					<p className='text-gray-400 text-sm mb-4'>Тема оформления</p>
					<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
						{themes.map(t => (
							<div
								key={t.name}
								className='space-y-2 cursor-pointer group'
								onClick={() => setTheme(t.name)}
							>
								<div
									className={`h-20 rounded-2xl border-2 transition-all ${t.color} ${theme === t.name ? "border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" : "border-white/5"}`}
								/>
								<p
									className={`text-center text-sm ${theme === t.name ? "text-white" : "text-gray-500"}`}
								>
									{t.name}
								</p>
							</div>
						))}
					</div>
				</div>
				<ProfileLanguageSection t={() => {}} />
			</div>
		</div>
	);
}
