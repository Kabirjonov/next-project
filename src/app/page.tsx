"use client";
import Hero from "@/components/sections/hero/hero";
import Herotion from "@/components/sections/herotion";
import Features from "@/components/sections/features/features";
import Cta from "@/components/sections/cta";
import Footer from "@/components/sections/footer";

export default function Home() {
	return (
		<>
			<Hero />
			<Herotion />
			<Features />
			<Cta />
			<Footer />
		</>
	);
}
