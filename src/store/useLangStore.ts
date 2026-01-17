import { create } from "zustand";
import { persist } from "zustand/middleware";

interface LangState {
	currentLang: "en" | "ru" | "uz";
	setLang: (lang: "en" | "ru" | "uz") => void;
}

export const useLangStore = create<LangState>()(
	persist(
		set => ({
			currentLang: "uz",
			setLang: lang => set({ currentLang: lang }),
		}),
		{ name: "planny-lang" },
	),
);
