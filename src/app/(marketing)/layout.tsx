// src/app/(marketing)/layout.tsx
import Navbar from "@/components/sections/navbar/Navbar";
import Footer from "@/components/sections/footer";

export default function MarketingLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className='flex min-h-screen flex-col bg-background'>
			<main className='flex-grow'>{children}</main>
			<Footer />
		</div>
	);
}
