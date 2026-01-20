"use client";

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import enCommon from "../../public/locales/en/common.json";
import ruCommon from "../../public/locales/ru/common.json";
import uzCommon from "../../public/locales/uz/common.json";

const ns = ["common"];
const defaultNS = "common";

const resources = {
	en: {
		common: enCommon,
	},
	ru: {
		common: ruCommon,
	},
	uz: {
		common: uzCommon,
	},
};

i18n
	.use(LanguageDetector)
	.use(initReactI18next)
	.init({
		resources,
		ns,
		defaultNS,
		fallbackLng: "en",
		supportedLngs: ["en", "ru", "uz"],
		debug: false,

		interpolation: {
			escapeValue: false,
		},

		detection: {
			order: ["localStorage", "navigator"],
			caches: ["localStorage"],
			lookupLocalStorage: "planny-lang",
		},

		load: "languageOnly",
	});

export default i18n;
