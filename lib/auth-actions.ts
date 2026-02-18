"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

export async function login(formData: FormData) {
    const username = formData.get("username");
    const password = formData.get("password");

    if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
        console.error("Missing ADMIN_USERNAME or ADMIN_PASSWORD environment variables");
        return { success: false, error: "Hệ thống chưa được cấu hình đúng" };
    }

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        const cookieStore = await cookies();
        // Set a simple session cookie
        cookieStore.set("admin_session", "authenticated", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 60 * 60 * 24, // 1 day
            path: "/",
        });
        return { success: true };
    }

    return { success: false, error: "Tên đăng nhập hoặc mật khẩu không đúng" };
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete("admin_session");
    redirect("/admin/login");
}

export async function checkSession() {
    const cookieStore = await cookies();
    return cookieStore.has("admin_session");
}
