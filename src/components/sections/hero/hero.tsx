"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "../../ui/Button";
import { useTranslation } from "react-i18next";
import Brand from "@/constants/logo";

const Hero = () => {
	const { t } = useTranslation();
	// Silliq aylantirish funksiyasi
	const scrollToFeatures = () => {
		const featuresSection = document.getElementById("features");
		if (featuresSection) {
			featuresSection.scrollIntoView({
				behavior: "smooth", // Silliq harakat
				block: "start", // Bo'limning boshi ekranda ko'rinsin
			});
		}
	};
	return (
		<section className='relative min-h-[70vh] flex flex-col items-center justify-center pt-20 pb-10 overflow-hidden'>
			{/* Orqa fondagi markaziy nur effekti */}
			<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/15 blur-[120px] rounded-full pointer-events-none' />

			<div className='container relative z-10 mx-auto px-6 text-center'>
				{/* Markaziy katta Logo */}
				<div className='mb-8 flex justify-center'>
					<div className='relative w-24 h-24'>
						{/* Logo orqasidagi kichik nur */}
						<div className='absolute inset-0 bg-primary/30 blur-2xl rounded-full animate-pulse' />
						<Image
							src={Brand.logoUrl}
							alt={Brand.name}
							fill
							className='object-contain relative z-10'
							priority
						/>
					</div>
				</div>
				{/* Asosiy Sarlavha (Gradient matn bilan) */}
				<h1 className='text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6'>
					{t("hero.title")}{" "}
					<span className='text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-brand-blue  to-primary'>
						{Brand.name}
					</span>
				</h1>
				{/* Tavsif matni */}
				<p className='max-w-2xl mx-auto text-lg text-white/60 leading-relaxed mb-10'>
					{t("hero.description")}
				</p>
				{/* Harakatga chaqiruv tugmalari (CTA) */}
				<div className='flex flex-col sm:flex-row items-center justify-center gap-4 '>
					<Button
						variant='primary'
						size='lg'
						className='w-full sm:w-auto text-base px-10 group'
						rightIcon={
							<ArrowRight className='w-5 h-5 group-hover:translate-x-1 transition-transform' />
						}
					>
						{t("hero.ctaStart")}
					</Button>

					<Button
						variant='outline'
						onClick={scrollToFeatures}
						size='lg'
						className='w-full sm:w-auto'
					>
						{t("hero.ctaLearn")}
					</Button>
				</div>
				{/* Statistika qismi (Bottom Stats) */}
			</div>
		</section>
	);
};

export default Hero;
