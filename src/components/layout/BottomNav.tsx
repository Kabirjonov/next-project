"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
	Home,
	CheckSquare,
	BookOpen,
	Sparkles,
	Trophy,
	Wallet,
	User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
	{ label: "Сегодня", icon: <Home size={22} />, href: "/" },
	{ label: "Задачи", icon: <CheckSquare size={22} />, href: "/tasks" },
	{ label: "Заметки", icon: <BookOpen size={22} />, href: "/notes" },
	{
		label: "AI Ассист",
		icon: <Sparkles size={28} />,
		href: "/smart-assistant",
		isAi: true,
	},
	{ label: "Привычки", icon: <Trophy size={22} />, href: "/habits" },
	{ label: "Финансы", icon: <Wallet size={22} />, href: "/finance" },
	{ label: "Профиль", icon: <User size={22} />, href: "/profile" },
];

export const BottomNav = () => {
	const pathname = usePathname();

	return (
		<div className='w-full'>
			<div className='fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pointer-events-none bg-[#8B7CFF]'>
				<nav className=' max-w-5xl mx-auto rounded-[2rem] flex items-end justify-between px-2 py-3 pointer-events-auto shadow-2xl shadow-purple-500/20'>
					{navItems.map(item => {
						const isActive = pathname === item.href;

						if (item.isAi) {
							return (
								<Link
									key={item.href}
									href={item.href}
									className='relative -top-8 flex flex-col items-center group'
								>
									<div className='w-16 h-16 bg-gradient-to-b from-[#A699FF] to-[#8B7CFF] rounded-full flex items-center justify-center text-white shadow-xl border-4 border-[#0B0E14] group-hover:scale-110 transition-transform duration-300'>
										<Sparkles fill='currentColor' />
									</div>
									<span className='text-[10px] text-white/80 font-medium mt-1 uppercase tracking-tighter'>
										{item.label}
									</span>
								</Link>
							);
						}

						return (
							<Link
								key={item.href}
								href={item.href}
								className='flex-1 flex flex-col items-center gap-1 group py-1'
							>
								<div
									className={cn(
										"p-2 rounded-xl transition-all",
										isActive
											? "bg-white/20 text-white"
											: "text-white/60 group-hover:text-white",
									)}
								>
									{item.icon}
								</div>
								<span
									className={cn(
										"text-[10px] font-medium uppercase tracking-tighter transition-colors",
										isActive
											? "text-white"
											: "text-white/50 group-hover:text-white",
									)}
								>
									{item.label}
								</span>
								{isActive && (
									<div className='w-1 h-1 bg-white rounded-full mt-0.5' />
								)}
							</Link>
						);
					})}
				</nav>
			</div>
		</div>
	);
};
