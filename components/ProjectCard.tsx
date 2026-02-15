"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin, Home, LandPlot } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectProps {
    id: string;
    title: string;
    category: "Căn hộ" | "Đất nền" | "Biệt thự";
    location: string;
    price: string;
    image: string;
    status: "Đang mở bán" | "Sắp mở bán" | "Đã bàn giao";
}

export default function ProjectCard({ project }: { project: ProjectProps }) {
    const categoryIcon = {
        "Căn hộ": <Home className="w-4 h-4" />,
        "Đất nền": <LandPlot className="w-4 h-4" />,
        "Biệt thự": <Home className="w-4 h-4" />,
    };

    return (
        <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100">
            {/* Image Container */}
            <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                {project.image ? (
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs font-bold uppercase"> No Image </div>
                )}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-brand-blue uppercase tracking-wider flex items-center gap-2">
                    {categoryIcon[project.category]}
                    {project.category}
                </div>
                <div className={cn(
                    "absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider",
                    project.status === "Đang mở bán" ? "bg-green-500" : "bg-gray-500"
                )}>
                    {project.status}
                </div>
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                        <Link href={`/projects/${project.id}`}>
                            <h3 className="text-xl font-bold text-brand-blue mb-2 group-hover:text-brand-gold transition-colors line-clamp-1">
                                {project.title}
                            </h3>
                        </Link>
                        <div className="flex items-center gap-1 text-text-secondary text-sm">
                            <MapPin className="w-3 h-3" />
                            {project.location}
                        </div>
                    </div>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="text-brand-gold font-bold text-lg">
                        {project.price}
                    </div>
                    <Link href={`/projects/${project.id}`} className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition-colors">
                        <ArrowUpRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
