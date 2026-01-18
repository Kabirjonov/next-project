import Dashboard from "@/components/dashboard/Dashboard";
import { DashboardHeader } from "./_components/DashboardHeader";
import Header from "./_components/Header";

export default function HomeAuth() {
	return (
		<div>
			<DashboardHeader>
				<Header />
			</DashboardHeader>
			<Dashboard />
		</div>
	);
}
