import { FinanceWidget } from "@/app/(dashboard)/_components/FinanceWidget";
import { HabitsWidget } from "@/app/(dashboard)/_components/HabitsWidget";
import { MoodWidget } from "@/app/(dashboard)/_components/MoodWidget";
import { TasksWidget } from "@/app/(dashboard)/_components/TasksWidget";
import { UpcomingWidget } from "@/app/(dashboard)/_components/UpcomingWidget";

export default function Dashboard() {
	return (
		<>
			<div className='min-h-screen bg-[#0B0E14] text-white '>
				<div className='max-w-7xl mx-auto space-y-8 pb-24 md:p-8'>
					<div className='grid grid-cols-1 lg:grid-cols-12 gap-6'>
						{/* Chap ustun (8 ustun) - Asosiy harakatlar */}
						<div className='lg:col-span-8 space-y-6'>
							<TasksWidget />
							<HabitsWidget />
						</div>

						{/* O'ng ustun (4 ustun) - Statistika va Vidjetlar */}
						<div className='lg:col-span-4 space-y-6'>
							<MoodWidget />
							<FinanceWidget />
							<UpcomingWidget />
						</div>
					</div>
				</div>
			</div>
		</>
	);
}
