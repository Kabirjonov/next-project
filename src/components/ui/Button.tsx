import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Loader2 } from "lucide-react";

// Klasslarni birlashtirish uchun yordamchi funksiya
function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

// Tugma variantlarini belgilash (Screenshotdagi dizayn asosida)
const buttonVariants = cva(
	"inline-flex items-center justify-center rounded-full text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 active:scale-95 ",
	{
		variants: {
			variant: {
				// Screenshotdagi asosiy gradient tugma
				primary:
					"text-background " +
					// "shadow-[0_0_15px_rgba(139,119,255,0.3)] " + // Oddiy holatda
					"hover:shadow-[0_0_40px_rgba(139,119,255,0.5)] hover:-translate-y-0.5 " + // Hoverda
					"border-none " +
					"bg-brand-blue bg-gradient-to-r from-purple-500 via-brand-blue to-primary ",

				// Outline: Hoverda nozik oqish nur va fon o'zgarishi
				outline:
					"border border-white/10 bg-transparent text-white " +
					"hover:bg-white/5 hover:border-white/20 " +
					"hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] hover:-translate-y-0.5",
				secondary: "bg-slate-800 text-white hover:bg-slate-700",
				ghost: "hover:bg-accent hover:text-accent-foreground",
			},
			size: {
				default: "h-12 px-8 py-2",
				sm: "h-9 px-4",
				lg: "h-14 px-10 text-base",
				icon: "h-10 w-10",
			},
		},
		defaultVariants: {
			variant: "primary",
			size: "default",
		},
	},
);

export interface ButtonProps
	extends
		React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	isLoading?: boolean;
	leftIcon?: React.ReactNode;
	rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	(
		{
			className,
			variant,
			size,
			isLoading,
			leftIcon,
			rightIcon,
			children,
			...props
		},
		ref,
	) => {
		return (
			<button
				className={cn(buttonVariants({ variant, size, className }))}
				ref={ref}
				disabled={isLoading || props.disabled}
				{...props}
			>
				{isLoading && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
				{!isLoading && leftIcon && <span className='mr-2'>{leftIcon}</span>}
				{children}
				{!isLoading && rightIcon && <span className='ml-2'>{rightIcon}</span>}
			</button>
		);
	},
);

Button.displayName = "Button";

export { Button, buttonVariants };
