import {
	Settings,
	Users,
	Smartphone,
	Bell,
	Volume2,
	Globe,
	Send,
	Lock,
} from "lucide-react";

export const PROFILE_TABS = [
	{ id: "general", label: "Общие", icon: Settings, labelKey: "general" },
	{ id: "friends", label: "Друзья", icon: Users, labelKey: "friends" },
	{ id: "devices", label: "Устройства", icon: Smartphone, labelKey: "devices" },
	{
		id: "notifications",
		label: "Уведомления",
		icon: Bell,
		labelKey: "notifications",
	},
	{ id: "sound", label: "Звук", icon: Volume2, labelKey: "sound" },
	{ id: "language", label: "Язык", icon: Globe, labelKey: "language" },
	{ id: "telegram", label: "Telegram", icon: Send, labelKey: "telegram" },
	{ id: "security", label: "Безопасность", icon: Lock, labelKey: "security" },
] as const;

export const THEME_OPTIONS = [
	{ id: "light", name: "Light", colors: "bg-white" },
	{ id: "dark", name: "Dark", colors: "bg-slate-900 border-2 border-primary" },
	{ id: "calm", name: "Calm Blue", colors: "bg-blue-50" },
	{ id: "forest", name: "Forest Green", colors: "bg-green-50" },
] as const;

export const LANGUAGE_OPTIONS = [
	{ code: "en", name: "English", flag: "🇬🇧" },
	{ code: "ru", name: "Русский", flag: "🇷🇺" },
	{ code: "uz", name: "Ўзбек", flag: "🇺🇿" },
] as const;

export type ProfileTab = (typeof PROFILE_TABS)[number];
export type ThemeOption = (typeof THEME_OPTIONS)[number];
export type LanguageOption = (typeof LANGUAGE_OPTIONS)[number];
