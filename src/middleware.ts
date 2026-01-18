import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
	// 1. Cookie'dan tokenni olish
	const token = request.cookies.get("auth-token")?.value;
	const { pathname } = request.nextUrl;

	// 2. Himoyalangan yo'llar (Dashboard, Tasks, Notes va h.k.)
	const isProtectedRoute =
		pathname.startsWith("/dashboard") ||
		pathname.startsWith("/tasks") ||
		pathname.startsWith("/notes");

	// 3. Agar foydalanuvchi auth bo'lmagan bo'lsa va himoyalangan yo'lga kirmoqchi bo'lsa
	if (isProtectedRoute && !token) {
		return NextResponse.redirect(new URL("/", request.url));
	}

	// 4. Agar foydalanuvchi auth bo'lgan bo'lsa va Landing Page'ga kirmoqchi bo'lsa
	// Uni avtomatik dashboardga yuboramiz
	if (token && pathname === "/") {
		return NextResponse.redirect(new URL("/dashboard", request.url));
	}

	return NextResponse.next();
}

// 5. Middleware qaysi yo'llarda ishlashini belgilash (Optimallashtirish uchun)
export const config = {
	matcher: [
		/*
		 * Quyidagilardan tashqari barcha yo'llarda ishlatish:
		 * - api (API yo'llari)
		 * - _next/static (statik fayllar)
		 * - _next/image (rasmlar)
		 * - favicon.ico (ikonka)
		 */
		"/((?!api|_next/static|_next/image|favicon.ico).*)",
	],
};
