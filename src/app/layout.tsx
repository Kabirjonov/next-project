import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Brand from "@/constants/logo";
import QueryProvider from "@/providers/QueryProvider";
import I18nProvider from "@/providers/i18n-provider";
import "@/i18n/config";
const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: Brand.name,
	description: Brand.tagline,
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang='en'>
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<I18nProvider>
					<QueryProvider>{children}</QueryProvider>
				</I18nProvider>
			</body>
		</html>
	);
}
