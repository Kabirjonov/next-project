// src/app/(dashboard)/layout.tsx
"use client";
import { GlobalFooter } from "@/components/dashboard/globalFooter";
export default function DashboardLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div>
			<main>{children}</main>
			<GlobalFooter />
		</div>
	);
}
