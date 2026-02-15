"use client";

import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import { ArrowRight } from "lucide-react";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";

interface Project {
    id: string;
    title: string;
    category: "Căn hộ" | "Đất nền" | "Biệt thự";
    location: string;
    price: string;
    image: string;
    status: "Đang mở bán" | "Sắp mở bán" | "Đã bàn giao";
}

export default function Portfolio() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const q = query(
                    collection(db, "projects"),
                    orderBy("createdAt", "desc"),
                    limit(6)
                );
                const querySnapshot = await getDocs(q);
                const projectsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                })) as Project[];
                setProjects(projectsData);
            } catch (error) {
                console.error("Error fetching projects:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProjects();
    }, []);
    return (
        <section id="projects" className="py-24 bg-gray-50">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="max-w-xl">
                        <h4 className="text-brand-gold font-bold tracking-widest uppercase mb-4 text-sm">Dự Án Tiêu Biểu</h4>
                        <h2 className="text-4xl font-bold text-brand-blue leading-tight">
                            Cơ hội đầu tư <span className="italic text-brand-gold">vàng</span> <br />
                            tại vịnh ngọc.
                        </h2>
                    </div>
                    <button className="px-6 py-3 border border-brand-blue text-brand-blue rounded-lg font-bold hover:bg-brand-blue hover:text-white transition-all flex items-center gap-2 group">
                        Xem tất cả dự án
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {loading ? (
                        [...Array(3)].map((_, i) => (
                            <div key={i} className="aspect-[4/5] bg-gray-200 animate-pulse rounded-2xl" />
                        ))
                    ) : (
                        projects.map((project, index) => (
                            <motion.div
                                key={project.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <ProjectCard project={project} />
                            </motion.div>
                        ))
                    )}
                    {!loading && projects.length === 0 && (
                        <div className="col-span-full text-center py-12 text-gray-500">
                            Chưa có dự án nào được đăng tải.
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
