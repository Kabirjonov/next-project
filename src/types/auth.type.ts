export const AuthEnum = {
	LOGIN: "login",
	REGISTER: "register",
	FORGOTPASSWORD: "forgotpassword",
} as const;
export type TAuthType = "login" | "register" | "forgotpassword";
