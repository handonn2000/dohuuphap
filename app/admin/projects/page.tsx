"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import Link from "next/link";
import { Plus, Trash2, Edit } from "lucide-react";

export default function ProjectsPage() {
    const [projects, setProjects] = useState<any[]>([]);

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        const querySnapshot = await getDocs(collection(db, "projects"));
        const projectsData = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));
        setProjects(projectsData);
    };

    const handleDelete = async (id: string) => {
        if (confirm("Bạn có chắc chắn muốn xóa dự án này không?")) {
            try {
                await deleteDoc(doc(db, "projects", id));
                alert("Xóa dự án thành công!");
                fetchProjects();
            } catch (error: any) {
                console.error("Lỗi khi xóa dự án:", error);
                alert("Có lỗi xảy ra khi xóa dự án: " + error.message);
            }
        }
    };

    return (
        <div className="p-8">
            <header className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold text-gray-800">Dự án</h1>
                <Link href="/admin/projects/new" className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-lg font-bold hover:bg-brand-blue/90 transition-colors">
                    <Plus className="w-4 h-4" /> Thêm dự án
                </Link>
            </header>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Tiêu đề</th>
                            <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Danh mục</th>
                            <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Trạng thái</th>
                            <th className="px-6 py-3 text-xs font-bold text-gray-500 uppercase">Thao tác</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {projects.map((project) => (
                            <tr key={project.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-900">{project.title}</td>
                                <td className="px-6 py-4 text-gray-500">{project.category}</td>
                                <td className="px-6 py-4 text-gray-500">{project.status}</td>
                                <td className="px-6 py-4 flex items-center gap-3">
                                    <Link href={`/admin/projects/${project.id}`} className="text-blue-500 hover:text-blue-700">
                                        <Edit className="w-4 h-4" />
                                    </Link>
                                    <button onClick={() => handleDelete(project.id)} className="text-red-500 hover:text-red-700">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                        {projects.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                    Không tìm thấy dự án nào. Hãy thêm dự án đầu tiên!
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
