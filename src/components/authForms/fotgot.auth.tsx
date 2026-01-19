"use client";
import { Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "../ui/Input";
import { FaGoogle } from "react-icons/fa6";
import { AuthEnum } from "@/types/auth.type";
import { authStore } from "@/store/authPage.store";

const ForgotPassword = () => {
	const { setAuth } = authStore();
	return (
		<div className='relative z-10 w-full md:w-1/4 bg-secondary/40 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-10 shadow-2xl'>
			<form className='space-y-6'>
				<button className='w-full flex items-center justify-center gap-3 bg-black/40 border border-white/10 hover:bg-black/60 text-white font-medium py-3.5 rounded-2xl transition-all duration-300'>
					<FaGoogle />
					Continue with Google
				</button>
				<div className='relative flex items-center justify-center py-4'>
					<div className='w-full h-[1px] bg-white/10' />
					<span className='absolute bg-secondary  px-4 text-[10px] text-white uppercase tracking-[0.2em] font-medium'>
						OR
					</span>
				</div>
				<Input
					label='Email'
					type='email'
					placeholder='you@example.com'
					leftIcon={<Mail size={18} />}
				/>

				<Button variant='primary' className='w-full py-7'>
					Reset Password
				</Button>
				<div className='text-center pt-2'>
					<p className='text-sm text-white/40'>
						Do you wanna back{" "}
						<span
							onClick={() => setAuth(AuthEnum.LOGIN)}
							className='text-(--brand-primary) hover:text-(--brand-primary-dark) transition-colors font-medium cursor-pointer'
						>
							Login
						</span>
					</p>
				</div>
			</form>
		</div>
	);
};

export default ForgotPassword;
