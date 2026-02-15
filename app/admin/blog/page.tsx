"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import Link from "next/link";
import { Plus, Trash2, Edit } from "lucide-react";

export default function BlogPage() {
    const [posts, setPosts] = useState<any[]>([]);

    useEffect(() => {
        fetchPosts();
    }, []);

    const fetchPosts = async () => {
        const querySnapshot = await getDocs(collection(db, "posts"));
        const postsData = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        setPosts(postsData);
    };

    const handleDelete = async (id: string) => {
        if (confirm("Bạn có chắc chắn muốn xóa bài viết này không?")) {
            try {
                await deleteDoc(doc(db, "posts", id));
                alert("Xóa bài viết thành công!");
                fetchPosts();
            } catch (error: any) {
                console.error("Lỗi khi xóa bài viết:", error);
                alert("Có lỗi xảy ra khi xóa bài viết: " + error.message);
            }
        }
    };

    return (
        <div className="p-8">
            <header className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Bài viết Blog</h1>
                <Link href="/admin/blog/new" className="flex items-center gap-2 px-4 py-2 bg-brand-gold text-white rounded-lg font-bold hover:bg-brand-gold/90 transition-colors">
                    <Plus className="w-4 h-4" /> Thêm bài viết
                </Link>
            </header>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Tiêu đề</th>
                            <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Ngày đăng</th>
                            <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {posts.map((post) => (
                            <tr key={post.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900 max-w-md truncate">{post.title}</td>
                                <td className="px-6 py-4 text-gray-500">{post.date}</td>
                                <td className="px-6 py-4 flex items-center gap-3">
                                    <Link href={`/admin/blog/${post.id}`} className="text-blue-500 hover:text-blue-700">
                                        <Edit className="w-4 h-4" />
                                    </Link>
                                    <button onClick={() => handleDelete(post.id)} className="text-red-500 hover:text-red-700">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {posts.length === 0 && (
                            <tr>
                                <td colSpan={3} className="px-6 py-8 text-center text-gray-500">
                                    Không tìm thấy bài viết nào. Hãy viết bài mới!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
