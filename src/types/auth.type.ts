export const AuthEnum = {
	LOGIN: "login",
	REGISTER: "register",
	FORGOTPASSWORD: "forgotpassword",
} as const;
export type TAuthType = "login" | "register" | "forgotpassword";

export interface AuthLogin {
	email: string;
	password: string;
}

export interface AuthRegister {
	name: string;
	email: string;
	password: string;
}

export interface AuthForgotPassword {
	email: string;
}

export type AuthFormValues = AuthLogin | AuthRegister | AuthForgotPassword;
