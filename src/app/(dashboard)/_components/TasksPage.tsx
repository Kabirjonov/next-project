"use client";

import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
	Search,
	Download,
	Grid3x3,
	CheckCircle2,
	Clock,
	AlertCircle,
	Plus,
	X,
} from "lucide-react";
import {
	useTaskStore,
	type TaskFilter,
	type TaskCategory,
} from "@/store/tasks.store";
import { cn } from "@/lib/utils";

export const TasksPage = () => {
	const { t } = useTranslation();
	// const [activeFilter, setActiveFilter] = useState<TaskFilter>("today");
	// const [activeCategory, setActiveCategory] = useState<TaskCategory>("all");
	// const [showForm, setShowForm] = useState(false);
	// const [formData, setFormData] = useState({
	// 	title: "",
	// 	description: "",
	// 	category: "personal" as Exclude<TaskCategory, "all">,
	// 	dueDate: new Date().toISOString().split("T")[0],
	// 	priority: "medium" as "low" | "medium" | "high",
	// 	reminder: "",
	// });

	// const { tasks, addTask, getTasks, toggleTask, removeTask } = useTaskStore();
	// const filteredTasks = getTasks(activeFilter, activeCategory);

	// const FILTERS: { id: TaskFilter; label: string }[] = [
	// 	{ id: "today", label: t("tasks.filters.today") },
	// 	{ id: "yesterday", label: t("tasks.filters.yesterday") },
	// 	{ id: "tomorrow", label: t("tasks.filters.tomorrow") },
	// 	{ id: "week", label: t("tasks.filters.week") },
	// 	{ id: "all", label: t("tasks.filters.all") },
	// 	{ id: "not_done", label: t("tasks.filters.notDone") },
	// ];

	// const CATEGORIES: { id: TaskCategory; label: string }[] = [
	// 	{ id: "all", label: t("tasks.categories.all") },
	// 	{ id: "personal", label: t("tasks.categories.personal") },
	// 	{ id: "work", label: t("tasks.categories.work") },
	// 	{ id: "mine", label: t("tasks.categories.mine") },
	// 	{ id: "friends", label: t("tasks.categories.friends") },
	// ];

	// const handleAddTask = (e: React.FormEvent) => {
	// 	e.preventDefault();
	// 	if (formData.title.trim()) {
	// 		addTask({
	// 			title: formData.title,
	// 			description: formData.description,
	// 			category: formData.category,
	// 			dueDate: new Date(formData.dueDate),
	// 			priority: formData.priority,
	// 			completed: false,
	// 			reminder: formData.reminder,
	// 		});
	// 		setFormData({
	// 			title: "",
	// 			description: "",
	// 			category: "personal",
	// 			dueDate: new Date().toISOString().split("T")[0],
	// 			priority: "medium",
	// 			reminder: "",
	// 		});
	// 		setShowForm(false);
	// 	}
	// };

	// const getCategoryCount = (category: TaskCategory) => {
	// 	if (category === "all") return tasks.length;
	// 	return tasks.filter(t => t.category === category).length;
	// };

	// const getPriorityColor = (priority: string) => {
	// 	switch (priority) {
	// 		case "high":
	// 			return "text-red-400";
	// 		case "medium":
	// 			return "text-yellow-400";
	// 		case "low":
	// 			return "text-green-400";
	// 		default:
	// 			return "text-white/60";
	// 	}
	// };

	// return (
	// 	<div className='min-h-screen bg-background text-white py-6 px-4 sm:px-6 lg:px-8 pb-24'>
	// 		<div className='max-w-5xl mx-auto'>
	// 			{/* Header */}
	// 			<div className='mb-8'>
	// 				<h1 className='text-3xl lg:text-4xl font-bold text-white mb-1'>
	// 					{t("tasks.title")}
	// 				</h1>
	// 				<p className='text-white/60'>
	// 					{filteredTasks.length}{" "}
	// 					{t("tasks.taskCount", { count: filteredTasks.length })}
	// 				</p>
	// 				<p className='text-white/40 text-sm mt-3 flex items-center gap-2'>
	// 					<AlertCircle size={16} />
	// 					{t("tasks.example")}
	// 				</p>
	// 			</div>

	// 			{/* Top Actions */}
	// 			<div className='flex items-center justify-between gap-4 mb-6'>
	// 				<div className='flex items-center gap-2'>
	// 					<div className='relative flex-1 sm:flex-none'>
	// 						<Search
	// 							size={18}
	// 							className='absolute left-3 top-1/2 -translate-y-1/2 text-white/40'
	// 						/>
	// 						<input
	// 							type='text'
	// 							placeholder={t("tasks.search")}
	// 							className='bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-white placeholder:text-white/40 focus:outline-none focus:border-primary/40 transition-all'
	// 						/>
	// 					</div>
	// 				</div>
	// 				<div className='flex items-center gap-2'>
	// 					<button className='p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all'>
	// 						<Download size={18} />
	// 					</button>
	// 					<button className='p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white/60 hover:text-white transition-all'>
	// 						<Grid3x3 size={18} />
	// 					</button>
	// 					<button
	// 						onClick={() => setShowForm(!showForm)}
	// 						className='px-4 py-2.5 rounded-xl bg-primary text-background hover:bg-primary/90 transition-all font-semibold flex items-center gap-2'
	// 					>
	// 						<Plus size={18} />
	// 						<span className='hidden sm:inline'>{t("tasks.form.create")}</span>
	// 					</button>
	// 				</div>
	// 			</div>

	// 			{/* Filter Tabs */}
	// 			<div className='flex overflow-x-auto gap-2 mb-6 pb-2 scrollbar-hide'>
	// 				{FILTERS.map(filter => (
	// 					<button
	// 						key={filter.id}
	// 						onClick={() => setActiveFilter(filter.id)}
	// 						className={cn(
	// 							"px-4 py-2 rounded-xl whitespace-nowrap transition-all font-medium text-sm",
	// 							activeFilter === filter.id
	// 								? "bg-primary text-background"
	// 								: "bg-white/5 text-white/60 hover:text-white hover:bg-white/10",
	// 						)}
	// 					>
	// 						📅 {filter.label}
	// 					</button>
	// 				))}
	// 			</div>

	// 			{/* Category Tabs */}
	// 			<div className='flex overflow-x-auto gap-2 mb-8 pb-2 scrollbar-hide'>
	// 				{CATEGORIES.map(cat => (
	// 					<button
	// 						key={cat.id}
	// 						onClick={() => setActiveCategory(cat.id)}
	// 						className={cn(
	// 							"px-4 py-2 rounded-xl whitespace-nowrap transition-all font-medium text-sm",
	// 							activeCategory === cat.id
	// 								? "bg-primary/20 border border-primary text-primary"
	// 								: "bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10",
	// 						)}
	// 					>
	// 						{cat.label} ({getCategoryCount(cat.id)})
	// 					</button>
	// 				))}
	// 			</div>

	// 			{/* Create Form */}
	// 			{showForm && (
	// 				<div className='bg-linear-to-r from-white/5 to-white/3 border border-white/10 rounded-2xl p-6 mb-8 backdrop-blur-xl'>
	// 					<div className='flex justify-between items-center mb-4'>
	// 						<h3 className='text-lg font-semibold text-white'>
	// 							{t("tasks.form.create")}
	// 						</h3>
	// 						<button
	// 							onClick={() => setShowForm(false)}
	// 							className='text-white/40 hover:text-white transition-colors'
	// 						>
	// 							<X size={20} />
	// 						</button>
	// 					</div>
	// 					<form onSubmit={handleAddTask} className='space-y-4'>
	// 						<input
	// 							type='text'
	// 							placeholder={t("tasks.form.taskName")}
	// 							value={formData.title}
	// 							onChange={e =>
	// 								setFormData({ ...formData, title: e.target.value })
	// 							}
	// 							className='w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-white/40 focus:outline-none focus:border-primary/40'
	// 							required
	// 						/>
	// 						<textarea
	// 							placeholder={t("tasks.form.description")}
	// 							value={formData.description}
	// 							onChange={e =>
	// 								setFormData({ ...formData, description: e.target.value })
	// 							}
	// 							className='w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder:text-white/40 focus:outline-none focus:border-primary/40 resize-none'
	// 							rows={3}
	// 						/>
	// 						<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
	// 							<select
	// 								value={formData.category}
	// 								onChange={e =>
	// 									setFormData({
	// 										...formData,
	// 										category: e.target.value as any,
	// 									})
	// 								}
	// 								className='bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/40'
	// 							>
	// 								<option value='personal'>
	// 									{t("tasks.categories.personal")}
	// 								</option>
	// 								<option value='work'>{t("tasks.categories.work")}</option>
	// 								<option value='mine'>{t("tasks.categories.mine")}</option>
	// 								<option value='friends'>
	// 									{t("tasks.categories.friends")}
	// 								</option>
	// 							</select>
	// 							<input
	// 								type='date'
	// 								value={formData.dueDate}
	// 								onChange={e =>
	// 									setFormData({ ...formData, dueDate: e.target.value })
	// 								}
	// 								className='bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/40'
	// 							/>
	// 							<select
	// 								value={formData.priority}
	// 								onChange={e =>
	// 									setFormData({
	// 										...formData,
	// 										priority: e.target.value as any,
	// 									})
	// 								}
	// 								className='bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white focus:outline-none focus:border-primary/40'
	// 							>
	// 								<option value='low'>{t("tasks.form.low")}</option>
	// 								<option value='medium'>{t("tasks.form.medium")}</option>
	// 								<option value='high'>{t("tasks.form.high")}</option>
	// 							</select>
	// 						</div>
	// 						<div className='flex gap-3'>
	// 							<button
	// 								type='submit'
	// 								className='flex-1 px-4 py-2.5 bg-primary text-background rounded-xl hover:bg-primary/90 transition-all font-semibold'
	// 							>
	// 								{t("tasks.form.create")}
	// 							</button>
	// 							<button
	// 								type='button'
	// 								onClick={() => setShowForm(false)}
	// 								className='flex-1 px-4 py-2.5 bg-white/5 text-white rounded-xl hover:bg-white/10 transition-all font-semibold'
	// 							>
	// 								{t("tasks.form.cancel")}
	// 							</button>
	// 						</div>
	// 					</form>
	// 				</div>
	// 			)}

	// 			{/* Tasks List */}
	// 			{filteredTasks.length === 0 ? (
	// 				<div className='text-center py-16'>
	// 					<Clock size={48} className='mx-auto text-white/20 mb-4' />
	// 					<p className='text-white/60 text-lg'>{t("tasks.empty")}</p>
	// 				</div>
	// 			) : (
	// 				<div className='space-y-3'>
	// 					{filteredTasks.map(task => (
	// 						<div
	// 							key={task.id}
	// 							className='bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/8 hover:border-white/20 transition-all group'
	// 						>
	// 							<div className='flex items-start gap-4'>
	// 								<button
	// 									onClick={() => toggleTask(task.id)}
	// 									className='flex-shrink-0 mt-1'
	// 								>
	// 									{task.completed ? (
	// 										<CheckCircle2 size={24} className='text-emerald-400' />
	// 									) : (
	// 										<div className='w-6 h-6 rounded-full border-2 border-white/20 hover:border-white/40 transition-colors' />
	// 									)}
	// 								</button>
	// 								<div className='flex-1 min-w-0'>
	// 									<div className='flex items-center gap-2 mb-1'>
	// 										<h3
	// 											className={cn(
	// 												"font-semibold text-white break-words",
	// 												task.completed && "line-through text-white/40",
	// 											)}
	// 										>
	// 											{task.title}
	// 										</h3>
	// 										<span
	// 											className={cn(
	// 												"px-2 py-0.5 rounded-md text-xs font-medium bg-white/10",
	// 												getPriorityColor(task.priority),
	// 											)}
	// 										>
	// 											{task.priority === "high"
	// 												? "🔴"
	// 												: task.priority === "medium"
	// 													? "🟡"
	// 													: "🟢"}
	// 										</span>
	// 									</div>
	// 									{task.description && (
	// 										<p className='text-white/50 text-sm mb-2'>
	// 											{task.description}
	// 										</p>
	// 									)}
	// 									<div className='flex items-center gap-3 text-xs text-white/40'>
	// 										<span className='px-2 py-1 rounded bg-white/5'>
	// 											{task.category}
	// 										</span>
	// 										<span>
	// 											{new Date(task.dueDate).toLocaleDateString("ru-RU")}
	// 										</span>
	// 										{task.reminder && <span>🔔 {task.reminder}</span>}
	// 									</div>
	// 								</div>
	// 								<button
	// 									onClick={() => removeTask(task.id)}
	// 									className='flex-shrink-0 text-white/20 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all'
	// 								>
	// 									<X size={20} />
	// 								</button>
	// 							</div>
	// 						</div>
	// 					))}
	// 				</div>
	// 			)}
	// 		</div>
	// 	</div>
	// );
return <div>Tasks</div>;
};
