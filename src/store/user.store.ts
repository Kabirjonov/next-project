import { IUser } from "@/types/user.type";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface UserState {
	isAuthenticated: boolean;
	user: IUser | null;
	login: (user: IUser) => void;
	logout: () => void;
	token?: string;
}

export const useUserStore = create<UserState>()(
	persist(
		set => ({
			isAuthenticated: false,
			user: null,
			login: user =>
				set({
					isAuthenticated: true,
					user,
				}),
			logout: () =>
				set({
					isAuthenticated: false,
					user: null,
				}),
		}),
		{
			name: "planny-user",
		},
	),
);
