"use client";

import { useTranslation } from "react-i18next";
import { cn } from "@/lib/utils";
import {
	CheckCircle2,
	Target,
	Calendar,
	Cpu,
	Heart,
	Wallet,
	BookOpen,
	BarChart3,
	Bell,
	Users2,
	Sparkles,
	Star,
} from "lucide-react";

interface Feature {
	title: string;
	desc: string;
}

const icons = [
	CheckCircle2,
	Target,
	Calendar,
	Cpu,
	Heart,
	Wallet,
	BookOpen,
	BarChart3,
	Bell,
	Users2,
	Sparkles,
	Star,
];

const Features = () => {
	const { t } = useTranslation();

	const features: Feature[] = t("features.items", {
		returnObjects: true,
		defaultValue: [],
	});

	if (!Array.isArray(features) || features.length === 0) {
		return null;
	}

	return (
		<section className='py-24 bg-background' id='features'>
			<div className='container mx-auto px-6'>
				<div className='text-center mb-16'>
					<h2 className='text-3xl md:text-5xl font-bold text-white mb-4'>
						{t("features.heading")}
					</h2>
					<p className='text-muted-foreground text-lg max-w-2xl mx-auto'>
						{t("features.subHeading")}
					</p>
				</div>

				<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6'>
					{features.map((item: Feature, index: number) => {
						const Icon = icons[index];
						return (
							<div
								key={index}
								className={cn(
									"group relative p-8 rounded-[2.5rem] border transition-all duration-500 cursor-pointer overflow-hidden",
									"bg-secondary/20 border-white/5",
									"hover:bg-secondary/40 hover:border-primary/40 hover:shadow-[0_0_40px_rgba(104,131,255,0.05)]",
								)}
							>
								<div className='absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500' />

								<div className='mb-6 w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 text-white/40 group-hover:bg-primary/20 group-hover:text-primary transition-all duration-500'>
									<Icon size={24} strokeWidth={1.5} />
								</div>

								<div className='relative z-10'>
									<h3 className='text-xl font-semibold text-white mb-3 group-hover:text-primary transition-colors'>
										{item.title}
									</h3>
									<p className='text-white/40 leading-relaxed text-sm group-hover:text-white/60 transition-colors'>
										{item.desc}
									</p>
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</section>
	);
};

export default Features;
