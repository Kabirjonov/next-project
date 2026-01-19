"use client";
import { useState } from "react";
import { AlertCircle, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { FaGoogle } from "react-icons/fa6";
import { AuthEnum } from "@/types/auth.type";
import { authStore } from "@/store/authPage.store";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "@/lib/validations/auth";
import { Button } from "@/components/ui/Button";
import { Input } from "../ui/Input";
import { useAuthActions } from "@/hooks/useAuth";
import { useUserStore } from "@/store/user.store";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
const LoginPage = () => {
	const [showPassword, setShowPassword] = useState<boolean>(false);
	const { setAuth } = authStore();
	const { login } = useUserStore();
	// const { login, isLoggingIn } = useAuthActions();
	const { isLoggingIn } = useAuthActions();
	const router = useRouter();
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm<LoginFormValues>({
		resolver: zodResolver(loginSchema),
		defaultValues: {
			email: "",
			password: "",
		},
	});

	// 2. Ma'lumotlar validatsiyadan o'tgandagina ushbu funksiya ishlaydi
	const onSubmit = (data: LoginFormValues) => {
		// login(data);
		try {
			// Lokal store-ga yozish
			login(data);

			toast.success("Muvaffaqiyatli kirdingiz (Test Mode)");
			router.push("/profile");
			// Dashboardga yo'naltirish
		} catch (error) {
			toast.error("Xatolik yuz berdi");
		}
	};
	return (
		<div className='relative z-10 w-full md:w-1/4 bg-secondary/40 backdrop-blur-2xl border border-white/5 rounded-[2.5rem] p-10 shadow-2xl'>
			<form className='space-y-6' onSubmit={handleSubmit(onSubmit)}>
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
				<div className='space-y-1'>
					<Input
						{...register("email")} // Inputni ro'yxatga olish
						label='Email'
						type='email'
						defaultValue={"qwe@gmail.com"}
						placeholder='you@example.com'
						leftIcon={<Mail size={18} />}
						className={errors.email ? "border-red-500/50" : ""}
					/>
					{errors.email && (
						<p className='text-[10px] text-red-400 flex items-center gap-1 ml-2'>
							<AlertCircle size={10} /> {errors.email.message}
						</p>
					)}
				</div>
				{/* Password Input */}
				<div className='space-y-1'>
					<Input
						{...register("password")}
						label='Password'
						placeholder='******'
						defaultValue={"password"}
						type={showPassword ? "text" : "password"}
						leftIcon={<Lock size={18} />}
						className={errors.password ? "border-red-500/50" : ""}
						rightIcon={
							<button
								type='button'
								onClick={() => setShowPassword(!showPassword)}
								className='text-white/40 hover:text-white transition-colors'
							>
								{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
							</button>
						}
					/>
					{errors.password && (
						<p className='text-[10px] text-red-400 flex items-center gap-1 ml-2'>
							<AlertCircle size={10} /> {errors.password.message}
						</p>
					)}
				</div>

				<Button
					variant='primary'
					className='w-full py-7'
					disabled={isLoggingIn}
				>
					{isLoggingIn ? (
						<span className='flex items-center gap-2'>
							<Loader2 className='animate-spin' /> Tekshirilmoqda...
						</span>
					) : (
						"Start My Day"
					)}
				</Button>
				<div className='text-center pt-2 flex justify-between'>
					<p className='text-sm text-white/40'>
						Don&apos;t have an account?{" "}
						<span
							onClick={() => setAuth(AuthEnum.REGISTER)}
							className='text-(--brand-primary) hover:text-(--brand-primary-dark) transition-colors font-medium cursor-pointer'
						>
							Sign up
						</span>
					</p>
					<p className='text-sm text-white/40'>
						<span
							onClick={() => setAuth(AuthEnum.FORGOTPASSWORD)}
							className='text-(--brand-primary) hover:text-(--brand-primary-dark) transition-colors font-medium cursor-pointer'
						>
							Forgot password?
						</span>
					</p>
				</div>
			</form>
		</div>
	);
};

export default LoginPage;
