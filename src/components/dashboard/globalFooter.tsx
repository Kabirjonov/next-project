"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";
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
import { dashboardLinks } from "@/constants/dashboardlinks";

export const GlobalFooter = () => {
	const pathname = usePathname();
	const { t } = useTranslation();


const navItems = [
  { href: dashboardLinks.home.href, label: t("navigation.today"), icon: Home },
  { href: dashboardLinks.task.href, label: t("navigation.tasks"), icon: CheckSquare },
  { href: dashboardLinks.not.href, label: t("navigation.notes"), icon: BookOpen },
  { href: dashboardLinks.smartAssistant.href, label: t("navigation.aiAssistant"), icon: Sparkles, isSpecial: true },
  { href: dashboardLinks.habits.href, label: t("navigation.habits"), icon: Trophy },
  { href: dashboardLinks.finance.href, label: t("navigation.finance"), icon: Wallet },
  { href: dashboardLinks.profile.href, label: t("navigation.profile"), icon: User },
];
	return (
		<div className='w-full'>
			<div className='fixed bottom-0 left-0 right-0 z-50 px-4  pointer-events-none' style={{backgroundColor: 'var(--brand-primary)'}}>
				<nav className=' max-w-5xl mx-auto rounded-[2rem] flex items-end justify-between px-2  pointer-events-auto shadow-2xl shadow-purple-500/20'>
					{navItems.map(item => {
						const isActive = pathname === item.href;

						if (item.isSpecial) {
							return (
								<Link
									key={item.href}
									href={item.href}
									className='relative -top-8 flex flex-col items-center group'
								>
									<div className='w-16 h-16 rounded-full flex items-center justify-center text-white shadow-xl border-4 border-[#0B0E14] group-hover:scale-110 transition-transform duration-300' style={{background: 'var(--brand-gradient-vertical)'}}>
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
									<item.icon size={22} />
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
