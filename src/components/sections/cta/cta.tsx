"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "../../ui/Button";
import Brand from "@/constants/logo";
import { useTranslation } from "react-i18next";
import Link from "next/link";

const Cta = () => {
	const { t } = useTranslation();

	return (
		<section className='relative py-32 overflow-hidden bg-background border-t border-white/5'>
			{/* Orqa fondagi markaziy nur effekti (Screenshotdagi kabi) */}
			<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none' />

			<div className='container relative z-10 mx-auto px-6 text-center'>
				{/* Logotip */}
				<div className='mb-8 flex justify-center animate-pulse'>
					<div className='relative w-20 h-20'>
						{/* Logotip fayli manzili */}
						<Image
							src={Brand.logoUrl}
							alt={Brand.name}
							fill
							className='object-contain drop-shadow-[0_0_20px_rgba(59,130,246,0.3)]'
						/>
					</div>
				</div>

				{/* Sarlavha */}
				<h2 className='text-3xl md:text-5xl font-bold text-white mb-6'>
					{t("cta.title")}
				</h2>

				{/* Tavsif matni */}
				<p className='text-muted-foreground text-lg max-w-2xl mx-auto mb-10 leading-relaxed text-gray-500'>
					{t("cta.description")}
				</p>

				{/* Harakatga chaqiruv tugmasi */}
				<Link href='/auth'>
					<Button
						variant='primary'
						size='lg'
						className='rounded-full px-8 py-6 text-base shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 group'
						rightIcon={
							<ArrowRight className='w-5 h-5 group-hover:translate-x-1 transition-transform' />
						}
					>
						{t("cta.buttonText")}
					</Button>
				</Link>
			</div>
		</section>
	);
};

export default Cta;
