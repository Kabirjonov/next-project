"use client";
import React, { useState } from "react";
import ChatLandingProps from "./ChatLandingProps";
import ChatInput from "./ChatInput";
import ChatHeader from "./ChatHeader";
import { useChatAi } from "@/hooks/use-chatAi";
import ChatContainer from "./ChatContainer";

export default function ChatController() {
	const [messages, setMessages] = useState<any[]>([]); // Suhbat tarixini saqlash uchun
	const { sendMessage, loading } = useChatAi();
	const handleAction = async (text: string) => {
		if (!text.trim() || loading) return;

		// 1. Foydalanuvchi xabarini ekranga qo'shish
		const userMsg = { role: "user", content: text };
		setMessages(prev => [...prev, userMsg]);

		// 2. Backendga yuborish
		const response = await sendMessage(text);

		if (response) {
			// 3. AI javobini qo'shish
			setMessages(prev => [
				...prev,
				{ role: "assistant", content: response.answer },
			]);
		}
	};
	return (
		<div>
			<ChatHeader />
			<div className='flex-1 flex flex-col items-center justify-center'>
				{messages.length === 0 ? (
					// Agar hali suhbat boshlanmagan bo'lsa
					<ChatLandingProps onSuggestionClick={handleAction} />
				) : (
					// Agar suhbat boshlangan bo'lsa, xabarlar ro'yxati
					<ChatContainer messages={messages} />
				)}
			</div>
			<ChatInput />
		</div>
	);
}
