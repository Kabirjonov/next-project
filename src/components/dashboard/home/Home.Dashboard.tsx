import { FinanceWidget } from "@/app/(dashboard)/_components/FinanceWidget";
import { HomeMoodWidget } from "@/components/dashboard/home/HomeMoodWidget";
import { HomeTasksWidget } from "@/components/dashboard/home/HomeTasksWidget";
import { UpcomingWidget } from "@/app/(dashboard)/_components/UpcomingWidget";
import { HomeHabitsWidget } from "./HomeHabitsWidget";

export default function HomeDashboard() {
	return (
		<>
			<div className='min-h-screen  text-foreground '>
					<div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
						<div className='lg:col-span-8 space-y-6'>
							<HomeTasksWidget />
							<HomeHabitsWidget />
						</div>
						<div className='lg:col-span-4 space-y-6'>
							<HomeMoodWidget />
							<FinanceWidget />
							<UpcomingWidget />
						</div>
					</div>
			</div>
		</>
	);
}
