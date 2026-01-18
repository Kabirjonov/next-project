"use client";
import Image from "next/image";
import Link from "next/link";
import Brand from "@/constants/logo";

export default function Footer() {
	return (
		<footer className='border-t border-white/5 bg-background/50'>
			<div className='container mx-auto flex flex-col md:flex-row justify-between items-center py-8 px-6 gap-6'>
				{/* Logotip va Copyright */}
				<div className='flex items-center gap-3 group'>
					<Image
						src={Brand.logoUrl}
						alt={Brand.name}
						height={32}
						width={32}
						className='opacity-80 group-hover:opacity-100 transition-opacity duration-500'
					/>
					<p className='text-muted-foreground hover:text-foreground text-sm transition-colors duration-500 ease-in-out cursor-default text-gray-500'>
						© 2025 {Brand.name}. All rights reserved.
					</p>
				</div>

				{/* Linklar qismi */}
				<div className='flex gap-8 text-sm items-center'>
					<Link
						href='/auth'
						className='text-muted-foreground hover:text-primary transition-all duration-300 ease-in-out relative after:content-[""] after:absolute text-gray-500 after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-primary after:transition-all hover:after:w-full'
					>
						Sign In
					</Link>

					<Link
						href='/auth'
						className='text-muted-foreground hover:text-primary transition-all duration-300 ease-in-out relative after:content-[""] after:absolute text-gray-500 after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-primary after:transition-all hover:after:w-full'
					>
						Register
					</Link>
				</div>
			</div>
		</footer>
	);
}
