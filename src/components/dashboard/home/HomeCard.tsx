// src/components/dashboard/DashboardCard.tsx
import { cn } from "@/lib/utils";

interface Props {
	title: string;
	icon?: React.ReactNode;
	children: React.ReactNode;
	className?: string;
	badge?: string;
}

export const DashboardCard = ({
	title,
	icon,
	children,
	className,
	badge,
}: Props) => (
	<div
		className={cn(
			"bg-[#161922]/40 backdrop-blur-xl border border-white/5 rounded-[2rem] p-6 hover:border-white/10 transition-all",
			className,
		)}
	>
		<div className='flex items-center justify-between mb-6'>
			<div className='flex items-center gap-3'>
				{icon && <div className='text-primary/80'>{icon}</div>}
				<h3 className='font-semibold text-lg text-white/90'>{title}</h3>
			</div>
			{badge && (
				<span className='text-xs bg-primary/10 text-primary px-3 py-1 rounded-full'>
					{badge}
				</span>
			)}
		</div>
		{children}
	</div>
);
