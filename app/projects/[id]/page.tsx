"use client";

import { useEffect, useState, use } from "react";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";
import {
    MapPin,
    Tag,
    Info,
    ChevronLeft,
    ArrowRight,
    Maximize2,
    Compass,
    Eye,
    Scaling,
    Building2,
    CheckCircle2,
    Calendar,
    ChevronRight,
    Loader2
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Project {
    id: string;
    title: string;
    category: string;
    location: string;
    price: string;
    detailedPrice?: string;
    status: string;
    description: string;
    image: string;
    images?: string[];
    unitCode?: string;
    subdivision?: string;
    view?: string;
    orientation?: string;
    landArea?: string;
    buildingArea?: string;
    highlights?: string[];
    linkedBlogId?: string;
}

export default function ProjectDetail({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeImageIndex, setActiveImageIndex] = useState(0);

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const docRef = doc(db, "projects", id);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setProject({ id: docSnap.id, ...docSnap.data() } as Project);
                }
            } catch (error) {
                console.error("Error fetching project:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProject();
    }, [id]);

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-white">
                <Loader2 className="w-10 h-10 animate-spin text-brand-blue" />
            </div>
        );
    }

    if (!project) {
        return (
            <div className="flex h-screen items-center justify-center bg-white">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-brand-blue mb-4">Không tìm thấy dự án</h2>
                    <Link href="/" className="text-brand-gold hover:underline">Quay lại trang chủ</Link>
                </div>
            </div>
        );
    }

    const allImages = project.images && project.images.length > 0 ? project.images : [project.image];

    return (
        <main className="min-h-screen bg-gray-50">
            {/* Header Navigation */}
            <div className="bg-white border-b sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2 text-text-secondary hover:text-brand-blue transition-colors group">
                        <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-medium">Quay lại</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <span className={cn(
                            "px-3 py-1 rounded-full text-xs font-bold uppercase",
                            project.status === "Đang mở bán" ? "bg-green-100 text-green-700" : "bg-brand-gold/10 text-brand-gold"
                        )}>
                            {project.status}
                        </span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-6 py-12">
                <div className="grid lg:grid-cols-12 gap-12">
                    {/* Left Column: Media & Content */}
                    <div className="lg:col-span-8 space-y-12">
                        {/* Image Gallery */}
                        <div className="space-y-4">
                            <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl bg-gray-200">
                                <Image
                                    src={allImages[activeImageIndex]}
                                    alt={project.title}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                                <div className="absolute top-6 right-6 bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                                    <Tag className="w-4 h-4 text-brand-gold" />
                                    <span className="text-sm font-bold text-brand-blue">{project.category}</span>
                                </div>
                            </div>

                            {/* Thumbnails */}
                            {allImages.length > 1 && (
                                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                    {allImages.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setActiveImageIndex(idx)}
                                            className={cn(
                                                "relative w-24 aspect-square rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all",
                                                activeImageIndex === idx ? "border-brand-gold shadow-md" : "border-transparent opacity-60 hover:opacity-100"
                                            )}
                                        >
                                            <Image src={img} alt={`${project.title} ${idx + 1}`} fill className="object-cover" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Title & Stats */}
                        <div>
                            <div className="flex items-center gap-3 text-brand-gold mb-3 font-medium uppercase tracking-widest text-sm">
                                <MapPin className="w-4 h-4" />
                                <span>{project.location}</span>
                            </div>
                            <h1 className="text-4xl md:text-5xl font-bold text-brand-blue mb-8 leading-tight">
                                {project.title}
                            </h1>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 group hover:border-brand-gold transition-colors">
                                    <div className="text-brand-gold mb-2 group-hover:scale-110 transition-transform">
                                        <Info className="w-6 h-6" />
                                    </div>
                                    <span className="block text-xs uppercase tracking-wider text-text-secondary font-bold mb-1">Mã căn</span>
                                    <span className="text-brand-blue font-bold text-lg">{project.unitCode || "N/A"}</span>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 group hover:border-brand-gold transition-colors">
                                    <div className="text-brand-gold mb-2 group-hover:scale-110 transition-transform">
                                        <Compass className="w-6 h-6" />
                                    </div>
                                    <span className="block text-xs uppercase tracking-wider text-text-secondary font-bold mb-1">Hướng</span>
                                    <span className="text-brand-blue font-bold text-lg">{project.orientation || "N/A"}</span>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 group hover:border-brand-gold transition-colors">
                                    <div className="text-brand-gold mb-2 group-hover:scale-110 transition-transform">
                                        <Eye className="w-6 h-6" />
                                    </div>
                                    <span className="block text-xs uppercase tracking-wider text-text-secondary font-bold mb-1">Tầm view</span>
                                    <span className="text-brand-blue font-bold text-lg">{project.view || "N/A"}</span>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 group hover:border-brand-gold transition-colors">
                                    <div className="text-brand-gold mb-2 group-hover:scale-110 transition-transform">
                                        <Scaling className="w-6 h-6" />
                                    </div>
                                    <span className="block text-xs uppercase tracking-wider text-text-secondary font-bold mb-1">Diện tích</span>
                                    <span className="text-brand-blue font-bold text-lg">{project.landArea || "N/A"}</span>
                                </div>
                            </div>
                        </div>

                        {/* Analysis & Detailed Info */}
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                            <h3 className="text-2xl font-bold text-brand-blue mb-6 flex items-center gap-3">
                                <div className="w-2 h-8 bg-brand-gold rounded-full" />
                                Thông tin chi tiết dự án
                            </h3>
                            <div className="prose prose-lg max-w-none text-text-secondary">
                                {project.description.split('\n').map((para, i) => (
                                    para ? <p key={i} className="mb-4 leading-relaxed">{para}</p> : <br key={i} />
                                ))}
                            </div>
                        </div>

                        {/* Highlights */}
                        {project.highlights && project.highlights.length > 0 && (
                            <div className="space-y-6">
                                <h3 className="text-2xl font-bold text-brand-blue">
                                    Điểm nhấn nổi bật
                                </h3>
                                <div className="grid md:grid-cols-2 gap-4">
                                    {project.highlights.map((item, i) => (
                                        <div key={i} className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-blue-50 group hover:border-brand-blue transition-all">
                                            <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-brand-blue shrink-0 group-hover:bg-brand-blue group-hover:text-white transition-all">
                                                <CheckCircle2 className="w-5 h-5" />
                                            </div>
                                            <span className="text-brand-blue font-medium">{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Pricing & Contact */}
                    <div className="lg:col-span-4 space-y-6">
                        {/* Price Card */}
                        <div className="bg-brand-blue p-8 rounded-[32px] text-white shadow-xl shadow-brand-blue/10 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-x-10 -translate-y-10 blur-3xl group-hover:scale-150 transition-transform duration-700" />
                            <span className="block text-brand-gold font-bold text-sm uppercase tracking-widest mb-2">Giá chào bán thực tế</span>
                            <div className="flex items-baseline gap-2 mb-4">
                                <span className="text-5xl font-bold">{project.price}</span>
                            </div>
                            <div className="text-white/70 text-sm mb-8 space-y-2 border-l-2 border-brand-gold/30 pl-4 py-1">
                                <p className="leading-relaxed">{project.detailedPrice || "Liên hệ để nhận bảng giá & chính sách chi tiết nhất."}</p>
                            </div>

                            {/* CTA Link to Blog */}
                            {project.linkedBlogId && (
                                <Link
                                    href={`/blog/${project.linkedBlogId}`}
                                    className="w-full bg-white text-brand-blue py-4 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-brand-gold hover:text-white transition-all mb-4"
                                >
                                    Xem bài phân tích đầu tư
                                    <ArrowRight className="w-5 h-5" />
                                </Link>
                            )}

                            <button className="w-full bg-brand-gold hover:bg-white hover:text-brand-blue text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all">
                                Nhận tư vấn ngay
                            </button>
                        </div>

                        {/* Why me card */}
                        <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100">
                            <h4 className="font-bold text-brand-blue mb-6">Tại sao chọn Đỗ Hữu Pháp?</h4>
                            <ul className="space-y-4 text-sm text-text-secondary">
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5" />
                                    <span>Am hiểu sâu sắc quy hoạch địa phương</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5" />
                                    <span>Thông tin minh bạch, chính xác 100%</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-brand-gold mt-1.5" />
                                    <span>Đồng hành trọn đời cùng nhà đầu tư</span>
                                </li>
                            </ul>

                            <div className="mt-8 p-4 bg-gray-50 rounded-2xl flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full overflow-hidden relative border-2 border-white shadow-sm shrink-0">
                                    <Image src="/dohuuphap2.jpg" alt="Đỗ Hữu Pháp" fill className="object-cover" />
                                </div>
                                <div>
                                    <p className="font-bold text-brand-blue text-sm">Đỗ Hữu Pháp</p>
                                    <p className="text-[10px] text-text-secondary uppercase tracking-tighter">BĐS Thật - Giá Thật</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
