"use client";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useUserStore } from "@/store/user.store"; // Sizning Zustand store
import { toast } from "sonner"; // Xabarlar uchun (ixtiyoriy)
import { AuthLogin, AuthRegister } from "@/types/auth.type";
import api from "@/lib/axios";

export const useAuthActions = () => {
	const router = useRouter();
	const { setToken, setUser, setIsAuthenticated } = useUserStore();
	// LOGIN MUTATION
	const loginMutation = useMutation({
		mutationFn: async (loginData: AuthLogin) => {
			const response = await api.post("/api/auth/login", loginData);
			return response.data;
		},
		onSuccess: data => {
			// 1. Tokenni saqlash
			setToken(data.token);
			setUser(data.user);
			setIsAuthenticated(true);

			// 2. Cookie-ga saqlash (Middleware uchun)
			document.cookie = `auth-token=${data.token}; path=/; max-age=86400`;

			toast.success("Xush kelibsiz!");
			router.replace("/dashboard");
		},
		onError: (error: any) => {
			toast.error(error.response?.data?.message || "Login xatosi yuz berdi");
		},
	});

	const registerMutation = useMutation({
		mutationFn: async (registerData: AuthRegister) => {
			const response = await api.post("/api/auth/register", registerData);
			return response.data;
		},
		onSuccess: () => {
			toast.success("Ro'yxatdan o'tdingiz! Endi login qiling.");
		},
		onError: (error: any) => {
			toast.error(error.response?.data?.message || "Ro'yxatdan o'tishda xato");
		},
	});

	return {
		login: loginMutation.mutate,
		isLoggingIn: loginMutation.isPending,
		register: registerMutation.mutate,
		isRegistering: registerMutation.isPending,
	};
};
