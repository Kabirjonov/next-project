import i18n from "i18next";
import { initReactI18next } from "react-i18next";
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

i18n.use(initReactI18next).init({
	resources,
	ns,
	defaultNS,
	lng: "en",
	fallbackLng: "en",
	interpolation: {
		escapeValue: false,
	},
	load: "languageOnly",
});

export default i18n;
