"use client";
import ForgotPassword from "@/components/authForms/fotgot.auth";
import LoginAuth from "@/components/authForms/loginAuth";
import RegisterAuth from "@/components/authForms/registerAuth";
import Brand from "@/constants/logo";
import { authStore } from "@/store/authPage.store";
import { AuthEnum } from "@/types/auth.type";
import Image from "next/image";

export default function Auth() {
	const { authState } = authStore();

	return (
		<div className='min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden'>
			<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none' />
			<div className='relative z-10 flex flex-col items-center mb-10 text-center'>
				<div className='relative w-16 h-16 mb-4'>
					<Image
						src={Brand.logoUrl}
						alt={Brand.name}
						fill
						className='object-contain'
					/>
				</div>
				<h1 className='text-3xl font-bold text-white mb-2'>{Brand.name}</h1>
				<p className='text-white/40 font-light'>Welcome back</p>
			</div>
			{authState === AuthEnum.LOGIN && <LoginAuth />}
			{authState === AuthEnum.REGISTER && <RegisterAuth />}
			{authState === AuthEnum.FORGOTPASSWORD && <ForgotPassword />}
		</div>
	);
}
