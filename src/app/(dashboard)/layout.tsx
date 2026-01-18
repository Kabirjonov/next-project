// src/app/(dashboard)/layout.tsx
"use client";
import { BottomNav } from "@/components/layout/BottomNav";
export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className='min-h-screen max-w-5xl mx-auto'>
			<main className='pb-32 px-4 container mx-auto'>{children}</main>
			<BottomNav />
		</div>
	);
}
