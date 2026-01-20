"use client";

import React, { useState } from "react";
import { Send, Mic, Sparkles } from "lucide-react";
import { ChatResponse, useChatAi } from "@/hooks/use-chatAi";

export default function ChatInput() {
	const [input, setInput] = useState<string>("");
	const { sendMessage, loading, error } = useChatAi();

	const handleSend = async () => {
		const response: ChatResponse | null = await sendMessage(input);

		if (response) {
			// response ichida 'answer' borligi TypeScript tomonidan kafolatlanadi
			console.log("AI javobi:", response.answer);
			setInput("");
		}
	};
	return (
		<div className='fixed bottom-0 left-0 w-full p-4 bg-gradient-to-t from-background to-transparent border-t border-border glass-card mb-3'>
			<div className='max-w-4xl mx-auto relative flex flex-col items-center gap-4'>
				{error && (
					<div className='text-red-400 text-sm bg-red-400/10 px-4 py-2 rounded-lg border border-red-400/20'>
						{error}
					</div>
				)}
				{/* Asosiy Input Bar */}
				<div className='relative w-full flex items-center gap-2'>
					<div className='relative flex-1 group'>
						<input
							type='text'
							value={input}
							onChange={e => setInput(e.target.value)}
							onKeyDown={e => e.key === "Enter" && handleSend()}
							placeholder='Сообщение...'
							className='w-full h-14 pl-6 pr-14 bg-secondary/50 border border-border rounded-2xl outline-none focus:border-brand-purple/50 focus:ring-1 focus:ring-brand-purple/30 transition-all glass-card text-foreground placeholder:text-muted-foreground'
						/>

						{/* Mikrofon belgisi */}
						<button className='absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-brand-purple transition-colors'>
							<Mic size={20} />
						</button>
					</div>

					{/* Yuborish tugmasi */}
					<button
						onClick={handleSend}
						disabled={loading || !input.trim()}
						className='h-14 w-14 flex items-center justify-center rounded-2xl bg-brand-blue text-white hover:brightness-110 active:scale-95 transition-all disabled:opacity-50 disabled:grayscale nav-item-glow'
					>
						<Send size={22} className={loading ? "animate-spin" : ""} />
					</button>
				</div>

				<div className='relative w-full flex items-center gap-2'>
					<div className='relative flex-1'>
						<input
							type='text'
							value={input}
							onChange={e => setInput(e.target.value)}
							onKeyDown={e => e.key === "Enter" && handleSend()}
							placeholder='Сообщение...'
							className='w-full h-14 pl-6 pr-14 bg-secondary/50 border border-border rounded-2xl outline-none focus:border-brand-purple/50 glass-card text-foreground'
							disabled={loading}
						/>
						<button className='absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-brand-purple transition-colors'>
							<Mic size={20} />
						</button>
					</div>

					<button
						onClick={handleSend}
						disabled={loading || !input.trim()}
						className='h-14 w-14 flex items-center justify-center rounded-2xl bg-brand-blue text-white hover:brightness-110 transition-all disabled:opacity-50'
					>
						<Send size={22} />
					</button>
				</div>
			</div>
		</div>
	);
}
