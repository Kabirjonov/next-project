"use client";

import React, { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";

interface Message {
	role: "user" | "assistant";
	content: string;
	timestamp: string;
}

export default function ChatContainer({ messages }: { messages: Message[] }) {
	const scrollRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		// Xabar qo'shilganda pastga tushish
		if (scrollRef.current) {
			scrollRef.current.scrollTo({
				top: scrollRef.current.scrollHeight,
				behavior: "smooth",
			});
		}
	}, [messages]);

	return (
		<div
			ref={scrollRef}
			className='flex-1 w-full max-w-3xl mx-auto overflow-y-auto px-4 py-8 scrollbar-hide'
			style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
		>
			<style jsx>{`
				div::-webkit-scrollbar {
					display: none;
				}
			`}</style>

			{messages.map((msg, idx) => (
				<ChatMessage
					key={idx}
					role={msg.role}
					content={msg.content}
					timestamp={msg.timestamp}
				/>
			))}
		</div>
	);
}
