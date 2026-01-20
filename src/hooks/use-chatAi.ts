import { useState } from "react";
import { AxiosError } from "axios";
import api from "@/lib/axios";
export interface ChatRequest {
	message: string;
}

export interface ChatResponse {
	answer: string;
	status: "success" | "error";
	timestamp: string;
}

export interface ChatError {
	message: string;
	code?: string;
}

export const useChatAi = () => {
	const [loading, setLoading] = useState<boolean>(false);
	const [error, setError] = useState<string | null>(null);

	const sendMessage = async (message: string): Promise<ChatResponse | null> => {
		if (!message.trim()) return null;

		setLoading(true);
		setError(null);

		try {
			// Axios orqali POST so'rovi
			// <ChatResponse, { message: string }> -> <Javob tipi, Yuboriladigan ma'lumot tipi>
			const { data } = await api.post<ChatResponse>("/api/chat", {
				message,
			} as ChatRequest);

			return data;
		} catch (err) {
			const axiosError = err as AxiosError<ChatError>;

			// Xatolik xabarini olish
			const errorMessage =
				axiosError.response?.data?.message || "Kutilmagan xatolik yuz berdi";
			setError(errorMessage);

			return null;
		} finally {
			setLoading(false);
		}
	};

	return { sendMessage, loading, error };
};
