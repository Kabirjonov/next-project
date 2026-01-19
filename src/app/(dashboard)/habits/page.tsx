import React from "react";
import { HabitManager } from "@/components/dashboard/habits/habitsheader";
import HobitsTypes from "@/components/dashboard/habits/hobitsTypes";
import HobitsDashboard from "@/components/dashboard/habits/hobitsDashboard";

export default function Habits() {
	return 	<>
		<HabitManager />
	<HobitsTypes/>
	<HobitsDashboard/>
	</>
}
