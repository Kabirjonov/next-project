import * as z from "zod";

export const loginSchema = z.object({
	email: z
		.string()
		.min(1, { message: "Email is required" })
		.email({ message: "Invalid email format" }),
	password: z
		.string()
		.min(6, { message: "Password must be at least 6 characters long" })
		.max(20, { message: "Password is too long" }),
});

export const registerSchema = z.object({
	name: z
		.string()
		.min(2, { message: "Name must be at least 2 characters long" }),
	email: z
		.string()
		.min(1, { message: "Email is required" })
		.email({ message: "Invalid email format" }),
	password: z
		.string()
		.min(6, { message: "Password must be at least 6 characters long" })
		.max(20, { message: "Password is too long" }),
});

// Sxemadan tip generatsiya qilish
export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
