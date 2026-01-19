import React from "react";
import { useTranslation } from "react-i18next";
import ProfileLanguageSection from "../langswitch";
import { useThemeStore } from "@/store/theme.store";
import { THEMES } from "@/constants/themes";

export default function View() {
	const { t } = useTranslation();
	const { theme, setTheme } = useThemeStore();

	return (
		<div>
			<div className='bg-[#161B22]/50 border border-white/5 rounded-[2.5rem] p-8 space-y-6 shadow-xl'>
				<h3 className='text-xl font-semibold mb-6'>
					{t("profile.appearance") || "Внешний вид"}
				</h3>

				<div className='mb-8'>
					<p className='text-gray-400 text-sm mb-4'>
						{t("profile.theme") || "Тема оформления"}
					</p>
					<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
						{THEMES.map(themeItem => (
							<div
								key={themeItem.id}
								className='space-y-2 cursor-pointer group'
								onClick={() => setTheme(themeItem.id)}
							>
								<div
									className={`h-20 rounded-2xl border-2 transition-all ${themeItem.color} ${theme.id === themeItem.id ? "border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.5)]" : "border-white/5 hover:border-white/20"}`}
								/>
								<p
									className={`text-center text-sm ${theme.id === themeItem.id ? "text-white" : "text-gray-500"}`}
								>
									{themeItem.name}
								</p>
							</div>
						))}
					</div>
				</div>
				<ProfileLanguageSection />
			</div>
		</div>
	);
}
