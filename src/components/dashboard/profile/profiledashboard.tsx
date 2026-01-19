"use client";

import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { useUserStore } from "@/store/user.store";
import {
	Moon,
	LogOut,
	Edit3,
	Camera,

} from "lucide-react";
import { ProfileTabs } from "./profileTaps";
import { useRouter } from "next/navigation";

export default function ProfileDashboard() {
	const { t } = useTranslation();
	const router = useRouter()
	const { user, logout } = useUserStore();
	const [activeTab, setActiveTab] = useState(t("profile.tabs.general"));
	const [theme, setTheme] = useState("Dark");
	const logOut = () => {
		logout();
		router.push("/");
	};



	return (
		<div className=' pt-8 pb-20 text-white animate-in fade-in duration-500'>
			<div className='flex justify-between items-center mb-2'>
				<div>
					<h1 className='text-3xl font-bold'>{t("profile.title")}</h1>
					<p className='text-gray-400 text-sm'>{t("profile.subtitle")}</p>
				</div>
				<div className='flex gap-3'>
					<button className='p-2 hover:bg-white/5 rounded-lg transition-colors'>
						<Moon size={20} />
					</button>
					<button
						onClick={() => logOut()}
						className='flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl transition-all'
					>
						<LogOut size={18} />
						<span>{t("profile.logout")}</span>
					</button>
				</div>
			</div>

			{/* 2. USER INFO CARD */}
			<div className=' border border-white/5 rounded-[2rem] p-8 mb-6 mt-8 relative group'>
				<div className='flex items-center gap-6'>
					<div className='relative'>
						<div className='w-24 h-24 bg-[#21262D] rounded-full flex items-center justify-center text-3xl font-bold border-2 border-white/5'>
							{user?.name?.charAt(0) || "A"}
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
								{t("profile.nickname")}{" "}
								<span className='text-white font-bold'>
									{t("profile.notSet")}
								</span>
							</span>
							<Edit3
								size={14}
								className='text-primary cursor-pointer hover:scale-110'
							/>
						</div>
					</div>
				</div>
				<div className='flex justify-between items-center mt-6  '>
					<span>{t("profile.noDescription")}</span>
					<Edit3
						size={14}
						className='text-primary cursor-pointer hover:scale-110'
					/>
				</div>
			</div>


			<ProfileTabs t={t} />
		</div>
	);
}
