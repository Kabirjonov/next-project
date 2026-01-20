"use client";
import { useEffect, useState } from "react";
import {
	Globe,
	Settings,
	Users,
	Laptop,
	Trophy,
	Volume2,
	Send,
	ShieldCheck,
} from "lucide-react";
import View from "./taps/view";
import { FriendsTab } from "./taps/FriendsTab";
import DeviceTab from "./taps/deviceTap";
import AchievementTab from "./taps/AppearanceTab";
import SoundTap from "./taps/soundTap";
import LanguageTap from "./taps/languageTap";
import TelegramTaps from "./taps/TelegramTaps";
import SecurityTap from "./taps/security";
import { useThemeStore } from "@/store/theme.store";
import { THEMES } from "@/constants/themes";
import { useTranslation } from "react-i18next";
import i18n from "@/i18n/config";

export const ProfileTabs = () => {
	const { t } = useTranslation();
	const [activeTab, setActiveTab] = useState("general");
	console.log("Active Tab:", activeTab);
	const { theme, setTheme } = useThemeStore();

	// Apply theme to document root
	const applyTheme = (selectedTheme: string) => {
		const root = document.documentElement;

		// Remove all theme classes
		root.classList.remove("light", "dark", "deepBlue", "purple", "oled");

		// Add new theme class
		root.classList.add(selectedTheme);

		// Update CSS variables for theme colors
		const selectedThemeData = THEMES.find(theme => theme.id === selectedTheme);
		if (selectedThemeData?.cssVariables) {
			Object.entries(selectedThemeData.cssVariables).forEach(([key, value]) => {
				root.style.setProperty(key, value);
			});
		}

		// Store theme
		setTheme(selectedTheme as any);
	};

	useEffect(() => {
		setActiveTab("general");
	}, [i18n.language]);
	const tabs = [
		{
			id: "general",
			label: t("profile.tabs.general"),
			icon: <Settings size={16} />,
		},
		{
			id: "friends",
			label: t("profile.tabs.friends"),
			icon: <Users size={16} />,
		},
		{
			id: "devices",
			label: t("profile.tabs.devices"),
			icon: <Laptop size={16} />,
		},
		{
			id: "achievements",
			label: t("profile.tabs.achievements"),
			icon: <Trophy size={16} />,
		},
		{
			id: "sound",
			label: t("profile.tabs.sound"),
			icon: <Volume2 size={16} />,
		},
		{
			id: "language",
			label: t("profile.tabs.language"),
			icon: <Globe size={16} />,
		},
		{
			id: "telegram",
			label: t("profile.tabs.telegram"),
			icon: <Send size={16} />,
		},
		{
			id: "security",
			label: t("profile.tabs.security"),
			icon: <ShieldCheck size={16} />,
		},
	];

	return (
		<div className='w-full space-y-6 '>
			{/* 1. TABS NAVIGATSIYA */}
			<div className='bg-secondary/50  border border-white/5 rounded-[1.5rem] p-2 flex flex-wrap gap-1 backdrop-blur-md'>
				{tabs.map(tab => (
					<button
						key={tab.id}
						onClick={() => setActiveTab(tab.id)}
						className={`flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-medium transition-all ${
							activeTab === tab.id
								? "bg-white/10 text-white"
								: "text-gray-500 hover:text-gray-300"
						}`}
					>
						{tab.icon}
						{tab.label}
					</button>
				))}
			</div>

			{/* 2. DINAMIK BODY QISMI */}
			<div className='transition-all duration-500 animate-in fade-in slide-in-from-bottom-2 '>
				{activeTab === "general" && <View />}
				{activeTab === "friends" && <FriendsTab />}
				{activeTab === "devices" && <DeviceTab />}
				{activeTab === "achievements" && <AchievementTab />}
				{activeTab === "sound" && <SoundTap />}
				{activeTab === "language" && <LanguageTap />}
				{activeTab === "telegram" && <TelegramTaps />}
				{activeTab === "security" && <SecurityTap />}
			</div>
		</div>
	);
};
