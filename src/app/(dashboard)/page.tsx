import { GlobalFooter } from "@/components/dashboard/globalFooter";
import GlobalHeader from "@/components/dashboard/globalHeader";
import HomeDashboard from "@/components/dashboard/home/Home.Dashboard";
import { HomeHeader } from "@/components/dashboard/home/Home.Header";

export default function HomeAuth() {
	return (
		<>
		<div className="border-b border-border py-4 mb-2">
			<HomeHeader />
		
		</div>
		<div className='min-h-screen max-w-5xl mx-auto'>

			<HomeDashboard />
			<GlobalFooter/>
		</div>
		</>
	);
}

