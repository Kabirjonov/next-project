"use client";

import React from "react";
import { cn } from "@/lib/utils"; // shadcn ishlatilsa

interface ChatMessageProps {
	content: string;
	role: "user" | "assistant";
	timestamp: string;
	avatarLetter?: string;
}

export default function ChatMessage({
	content,
	role,
	timestamp,
	avatarLetter,
}: ChatMessageProps) {
	const isUser = role === "user";

	return (
		<div
			className={cn(
				"flex w-full gap-3 mb-6 animate-in fade-in slide-in-from-bottom-2 duration-300",
				isUser ? "flex-row-reverse" : "flex-row",
			)}
		>
			{/* Avatar */}
			<div
				className={cn(
					"flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium border border-glass-border shadow-lg",
					isUser
						? "bg-brand-purple text-white"
						: "bg-secondary text-brand-purple",
				)}
			>
				{isUser ? avatarLetter || "A" : "🤖"}
			</div>

			{/* Message Bubble & Time */}
			<div
				className={cn(
					"flex flex-col max-w-[75%]",
					isUser ? "items-end" : "items-start",
				)}
			>
				<div
					className={cn(
						"px-5 py-3 rounded-[24px] text-[15px] leading-relaxed shadow-sm",
						isUser
							? "bg-brand-purple text-white rounded-tr-none"
							: "bg-secondary/80 backdrop-blur-sm border border-glass-border text-foreground rounded-tl-none",
					)}
				>
					{content}
				</div>

				{/* Timestamp */}
				<span className='text-[11px] text-muted-foreground mt-1.5 px-1 opacity-70'>
					{timestamp}
				</span>
			</div>
		</div>
	);
}
