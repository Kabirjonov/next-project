"use client";
import Hero from "@/components/sections/hero/hero";
import Herotion from "@/components/sections/hero/herotion";
import Features from "@/components/sections/features/features";
import Cta from "@/components/sections/cta/cta";
import Footer from "@/components/sections/footer";
import Navbar from "@/components/sections/navbar/Navbar";

export default function HomeUnAuth() {
	return (
		<>
			<Navbar />
			<Hero />
			<Herotion />
			<Features />
			<Cta />
			<Footer />
		</>
	);
}
