"use client";

interface Props {
	children: React.ReactNode;
}
export const DashboardHeader = ({ children }: Props) => {
	return <header className='max-w-5xl mx-auto py-4'>{children}</header>;
};

// Helper Icon Component with hover effects and tooltips
