"use client";

import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const [stats, setStats] = useState({ projects: 0, blogs: 0 });
    const router = useRouter();

    useEffect(() => {
        const fetchStats = async () => {
            // In a real app complexity, we might want dedicated counters or server aggregation
            // For now, just fetching size is okay for small scale
            const projectsSnap = await getDocs(collection(db, "projects"));
            const blogsSnap = await getDocs(collection(db, "posts"));
            setStats({ projects: projectsSnap.size, blogs: blogsSnap.size });
        };

        fetchStats();
    }, []);

    const handleLogout = async () => {
        await auth.signOut();
        router.push("/admin/login");
    };

    return (
        <div className="p-8">
            <header className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Tổng quan</h2>
                <div className="flex gap-4">
                    <Link href="/admin/projects/new" className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-lg font-bold hover:bg-brand-blue/90 transition-colors">
                        <Plus className="w-4 h-4" /> Dự án mới
                    </Link>
                    <Link href="/admin/blog/new" className="flex items-center gap-2 px-4 py-2 bg-brand-gold text-white rounded-lg font-bold hover:bg-brand-gold/90 transition-colors">
                        <Plus className="w-4 h-4" /> Bài viết mới
                    </Link>
                </div>
            </header>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium mb-2">Tổng số dự án</h3>
                    <p className="text-3xl font-bold text-brand-blue">{stats.projects}</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-gray-500 text-sm font-medium mb-2">Tổng số bài viết</h3>
                    <p className="text-3xl font-bold text-brand-gold">{stats.blogs}</p>
                </div>
            </div>
        </div>
    );
}
