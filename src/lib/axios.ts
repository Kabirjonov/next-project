import axios from "axios";
import { useUserStore } from "@/store/user.store";

const api = axios.create({
	baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
	headers: {
		"Content-Type": "application/json",
	},
});

// REQUEST INTERCEPTOR: Har bir so'rovga tokenni qo'shish
api.interceptors.request.use(config => {
	// Client-side'da Zustand store-dan tokenni olish
	const token = useUserStore.getState().token;

	if (token) {
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

// RESPONSE INTERCEPTOR: 401 (Unauthorized) xatosini ushlash
api.interceptors.response.use(
	response => response,
	error => {
		if (error.response?.status === 401) {
			// Token muddati o'tgan bo'lsa, logout qilish
			useUserStore.getState().logout();
			window.location.href = "/";
		}
		return Promise.reject(error);
	},
);

export default api;
