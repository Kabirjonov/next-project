"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "../../shared/LanguageSwitcher";
import { navContent } from "./navbar.content";
import { useLangStore } from "@/store/lang.store";
import Brand from "@/constants/logo";

export default function Navbar() {
	const { currentLang } = useLangStore();
	const t = navContent[currentLang];
	return (
		<header className='fixed top-0 left-0 right-0 z-50  backdrop-blur-lg border-b border-border/50  '>
			<div className='max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between'>
				<Link href='/' className='flex items-center gap-3'>
					<Image
						src={Brand.logoUrl}
						alt={Brand.name}
						width={40}
						height={40}
						priority
					/>
					<span className='text-xl font-bold text-foreground'>
						{Brand.name}
					</span>
				</Link>

				<div className='flex items-center gap-5'>
					<LanguageSwitcher />
					<Link
						href='/auth'
						className='text-sm font-medium text-white/80 hover:text-secondary transition-colors hidden md:block'
					>
						{t.signIn}
					</Link>
					<Link href={"/auth"}>
						<Button
							variant='primary'
							size='sm'
							className='rounded-full px-6 shadow-lg shadow-blue-500/20 text-foreground'
						>
							{t.getStarted}
						</Button>
					</Link>
				</div>
			</div>
		</header>
	);
}
