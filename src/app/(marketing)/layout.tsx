// src/app/(marketing)/layout.tsx
export default function MarketingLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<div className='flex min-h-screen flex-col bg-background'>
			<main className='flex-grow'>{children}</main>
		</div>
	);
}
