"use client";
import React, { useState } from "react";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { ru } from "date-fns/locale";
import { Calendar } from "lucide-react";

export default function DateRangePicker() {
	const [range, setRange] = useState<DateRange | undefined>();
	const [isOpen, setIsOpen] = useState(false);

	const handleSelect = (selectedRange?: DateRange) => {
		setRange(selectedRange);

		// 👉 Agar from va to tanlansa — avtomatik yopiladi
		if (selectedRange?.from && selectedRange?.to) {
			setIsOpen(false);
		}
	};

	return (
		<div className='relative inline-block'>
			<button
				onClick={() => setIsOpen(prev => !prev)}
				className='flex items-center gap-2 px-4 py-2 bg-secondary/40 border border-border rounded-2xl text-sm font-medium text-foreground hover:bg-secondary/60 transition'
			>
				<Calendar className='w-4 h-4' />
				<span>
					{range?.from
						? range.to
							? `${range.from.toLocaleDateString()} – ${range.to.toLocaleDateString()}`
							: `${range.from.toLocaleDateString()} – …`
						: "Выберите диапазон дат"}
				</span>
			</button>

			{isOpen && (
				<div className='absolute z-50 mt-2'>
					<DayPicker
						mode='range'
						selected={range}
						onSelect={handleSelect}
						numberOfMonths={2}
						locale={ru}
						weekStartsOn={1}
						className='bg-secondary p-6 rounded-2xl text-white border border-border shadow-2xl'
						classNames={{
							months: "flex gap-8",
							caption:
								"flex justify-center items-center mb-4 text-sm font-medium",
							nav: "flex items-center gap-2",
							day_selected:
								" text-white font-bold shadow-lg shadow-indigo-500/30",
							day_today: "border border-indigo-500/40 text-indigo-400",
							day_range_middle: "bg-indigo-500/20",
							day_range_start: " text-white",
							day_range_end: " text-white",
						}}
					/>
				</div>
			)}
		</div>
	);
}
