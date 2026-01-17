"use client";

import React from "react";
import { cn } from "@/lib/utils"; // klasslarni birlashtirish funksiyasi

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
	label?: string;
	error?: string;
	leftIcon?: React.ReactNode;
	rightIcon?: React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
	({ className, label, error, leftIcon, rightIcon, type, ...props }, ref) => {
		return (
			<div className='w-full space-y-2'>
				{/* Label qismi */}
				{label && (
					<label className='text-sm font-medium text-white/60 ml-1'>
						{label}
					</label>
				)}

				<div className='relative group'>
					{/* Chap tomondagi ikonka */}
					{leftIcon && (
						<div className='absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-primary transition-colors'>
							{leftIcon}
						</div>
					)}

					<input
						type={type}
						className={cn(
							"w-full bg-black/40 border border-white/5 rounded-2xl px-5 py-4 text-white outline-none",
							"focus:ring-2 focus:ring-primary/40 focus:border-transparent transition-all",
							"placeholder:text-white/20 disabled:opacity-50 disabled:cursor-not-allowed",
							// Agar chapda ikonka bo'lsa, textni suramiz
							leftIcon && "pl-12",
							// Agar o'ngda ikonka bo'lsa, textni suramiz
							rightIcon && "pr-12",
							// Parol uchun maxsus stil (sariq fon) - ixtiyoriy
							type === "password" &&
								props.defaultValue &&
								"bg-[#FFF9C4]/90 text-black font-mono",
							className,
						)}
						ref={ref}
						{...props}
					/>

					{/* O'ng tomondagi ikonka (masalan, Eye ikonka uchun) */}
					{rightIcon && (
						<div className='absolute right-5 top-1/2 -translate-y-1/2 flex items-center'>
							{rightIcon}
						</div>
					)}
				</div>

				{/* Xatolik xabari */}
				{error && (
					<p className='text-xs text-red-500 ml-1 animate-in fade-in slide-in-from-top-1'>
						{error}
					</p>
				)}
			</div>
		);
	},
);

Input.displayName = "Input";

export { Input };
