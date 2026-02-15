"use client";

import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter, usePathname } from "next/navigation";
import { Loader2, List, FileText, LogOut } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setUser(user);
                if (pathname === "/admin/login") {
                    router.push("/admin/dashboard");
                }
            } else {
                setUser(null);
                if (pathname !== "/admin/login") {
                    router.push("/admin/login");
                }
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [router, pathname]);

    const handleLogout = async () => {
        await auth.signOut();
        router.push("/admin/login");
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
            </div>
        );
    }

    // Don't show sidebar on login page
    if (pathname === "/admin/login") {
        return (
            <div className="min-h-screen bg-gray-50">
                {children}
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex h-screen overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
                <div className="p-6 border-b border-gray-200">
                    <h1 className="text-xl font-bold text-brand-blue">Quản Trị Hệ Thống</h1>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    <Link href="/admin/dashboard" className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${pathname === '/admin/dashboard' ? 'bg-brand-blue/5 text-brand-blue' : 'text-text-secondary hover:bg-gray-50'}`}>
                        <List className="w-5 h-5" /> Tổng quan
                    </Link>
                    <Link href="/admin/projects" className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${pathname.startsWith('/admin/projects') ? 'bg-brand-blue/5 text-brand-blue' : 'text-text-secondary hover:bg-gray-50'}`}>
                        <FileText className="w-5 h-5" /> Dự án
                    </Link>
                    <Link href="/admin/blog" className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${pathname.startsWith('/admin/blog') ? 'bg-brand-blue/5 text-brand-blue' : 'text-text-secondary hover:bg-gray-50'}`}>
                        <FileText className="w-5 h-5" /> Bài viết Blog
                    </Link>
                </nav>
                <div className="p-4 border-t border-gray-200">
                    <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg font-medium w-full transition-colors">
                        <LogOut className="w-5 h-5" /> Đăng xuất
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
