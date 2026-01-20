import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TaskCategory = "all" | "personal" | "work" | "mine" | "friends";
export type TaskFilter =
	| "today"
	| "yesterday"
	| "tomorrow"
	| "week"
	| "all"
	| "not_done";

export interface Task {
	id: string;
	title: string;
	description?: string;
	category: Exclude<TaskCategory, "all">;
	dueDate: Date;
	completed: boolean;
	priority: "low" | "medium" | "high";
	reminder?: string;
}

interface TaskState {
	tasks: Task[];
	addTask: (task: Omit<Task, "id">) => void;
	removeTask: (id: string) => void;
	updateTask: (id: string, task: Partial<Task>) => void;
	toggleTask: (id: string) => void;
	getTasks: (filter: TaskFilter, category: TaskCategory) => Task[];
	laoding?: boolean;
}

export const useTaskStore = create<TaskState>()(
	persist(
		set => ({
			tasks: [],
			addTask: task =>
				set(state => ({
					tasks: [
						...state.tasks,
						{
							...task,
							id: Math.random().toString(36).substr(2, 9),
						},
					],
				})),
			removeTask: id =>
				set(state => ({
					tasks: state.tasks.filter(t => t.id !== id),
				})),
			updateTask: (id, task) =>
				set(state => ({
					tasks: state.tasks.map(t => (t.id === id ? { ...t, ...task } : t)),
				})),
			toggleTask: id =>
				set(state => ({
					tasks: state.tasks.map(t =>
						t.id === id ? { ...t, completed: !t.completed } : t,
					),
				})),
			getTasks: (filter, category) => {
				const state = (useTaskStore as any).getState() as TaskState;
				let filtered = [...state.tasks];

				// Category filter
				if (category !== "all") {
					filtered = filtered.filter(t => t.category === category);
				}

				// Date filter
				const now = new Date();
				const today = new Date(
					now.getFullYear(),
					now.getMonth(),
					now.getDate(),
				);
				const tomorrow = new Date(today);
				tomorrow.setDate(tomorrow.getDate() + 1);
				const yesterday = new Date(today);
				yesterday.setDate(yesterday.getDate() - 1);
				const weekEnd = new Date(today);
				weekEnd.setDate(weekEnd.getDate() + 7);

				switch (filter) {
					case "today":
						filtered = filtered.filter(t => {
							const taskDate = new Date(t.dueDate);
							return (
								taskDate.getFullYear() === today.getFullYear() &&
								taskDate.getMonth() === today.getMonth() &&
								taskDate.getDate() === today.getDate()
							);
						});
						break;
					case "yesterday":
						filtered = filtered.filter(t => {
							const taskDate = new Date(t.dueDate);
							return (
								taskDate.getFullYear() === yesterday.getFullYear() &&
								taskDate.getMonth() === yesterday.getMonth() &&
								taskDate.getDate() === yesterday.getDate()
							);
						});
						break;
					case "tomorrow":
						filtered = filtered.filter(t => {
							const taskDate = new Date(t.dueDate);
							return (
								taskDate.getFullYear() === tomorrow.getFullYear() &&
								taskDate.getMonth() === tomorrow.getMonth() &&
								taskDate.getDate() === tomorrow.getDate()
							);
						});
						break;
					case "week":
						filtered = filtered.filter(
							t => t.dueDate >= today && t.dueDate <= weekEnd,
						);
						break;
					case "not_done":
						filtered = filtered.filter(t => !t.completed);
						break;
					case "all":
						break;
				}

				return filtered;
			},
		}),
		{ name: "planny-tasks" },
	),
);
