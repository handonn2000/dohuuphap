"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function login(formData: FormData) {
    const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

    const username = formData.get("username");
    const password = formData.get("password");

    console.log("Login attempt for:", username);
    console.log("Configured Username:", ADMIN_USERNAME ? "Yes" : "No");

    if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
        console.error("Missing ADMIN_USERNAME or ADMIN_PASSWORD environment variables");
        return { success: false, error: "Hệ thống chưa được cấu hình đúng. Vui lòng kiểm tra biến môi trường." };
    }

    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
        try {
            const cookieStore = await cookies();
            // Firebase Hosting only allows cookies named '__session'
            cookieStore.set("__session", "authenticated", {
                httpOnly: true,
                secure: true,
                sameSite: "lax",
                maxAge: 60 * 60 * 24, // 1 day
                path: "/",
            });
            console.log("Login successful, session set.");
            return { success: true };
        } catch (error) {
            console.error("Failed to set cookie:", error);
            return { success: false, error: "Không thể thiết lập phiên đăng nhập." };
        }
    }

    return { success: false, error: "Tên đăng nhập hoặc mật khẩu không đúng" };
}

export async function logout() {
    const cookieStore = await cookies();
    cookieStore.delete("__session");
    redirect("/admin/login");
}

export async function checkSession() {
    const cookieStore = await cookies();
    return cookieStore.has("__session");
}
