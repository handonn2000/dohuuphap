"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { db } from "@/lib/firebase";
import { doc, getDoc } from "firebase/firestore";

interface Post {
    id: string;
    title: string;
    content: string;
    excerpt: string;
    date: string;
    author: string;
    category: string;
    image: string;
}

export default function BlogDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            if (!params.id) return;

            try {
                const docRef = doc(db, "posts", params.id as string);
                const docSnap = await getDoc(docRef);

                if (docSnap.exists()) {
                    setPost({ id: docSnap.id, ...docSnap.data() } as Post);
                } else {
                    console.error("No such document!");
                }
            } catch (error) {
                console.error("Error fetching post:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [params.id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-brand-blue border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    if (!post) {
        return (
            <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
                <h1 className="text-2xl font-bold text-brand-blue mb-4">Không tìm thấy bài viết</h1>
                <Link href="/blog" className="text-brand-gold font-bold hover:underline">Quay lại danh sách bài viết</Link>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-white pb-24">
            {/* Header / Hero Area */}
            <div className="relative h-[50vh] min-h-[400px] w-full bg-brand-blue overflow-hidden">
                {post.image ? (
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className="object-cover opacity-60"
                        priority
                    />
                ) : (
                    <div className="absolute inset-0 bg-brand-blue/80" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-blue via-brand-blue/40 to-transparent" />

                <div className="absolute bottom-0 left-0 w-full p-6 md:p-12">
                    <div className="container mx-auto">
                        <Link href="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 text-sm font-medium">
                            <ArrowLeft className="w-4 h-4" /> Kiến thức & Phân tích
                        </Link>
                        <h1 className="text-3xl md:text-5xl font-bold text-white max-w-4xl leading-tight">
                            {post.title}
                        </h1>
                    </div>
                </div>
            </div>

            {/* Content Area */}
            <div className="container mx-auto px-6 mt-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Main Content */}
                    <div className="lg:w-2/3">
                        <div className="prose prose-blue lg:prose-xl max-w-none 
                            prose-headings:text-brand-blue prose-headings:font-bold 
                            prose-p:text-text-secondary prose-a:text-brand-gold prose-strong:text-brand-blue
                            prose-blockquote:border-l-4 prose-blockquote:border-brand-blue/20 prose-blockquote:bg-gray-50/50 prose-blockquote:py-1 prose-blockquote:pr-4">
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                    blockquote: ({ children }) => {
                                        // children is often a <p>
                                        const content = children?.toString() || "";

                                        // Simple alert detection
                                        const alerts = [
                                            { key: '[!IMPORTANT]', color: 'border-l-brand-gold', bg: 'bg-brand-gold/5', label: 'QUAN TRỌNG', iconColor: 'text-brand-gold' },
                                            { key: '[!WARNING]', color: 'border-l-red-500', bg: 'bg-red-50', label: 'CẢNH BÁO', iconColor: 'text-red-500' },
                                            { key: '[!CAUTION]', color: 'border-l-red-600', bg: 'bg-red-50', label: 'LƯU Ý', iconColor: 'text-red-600' },
                                            { key: '[!NOTE]', color: 'border-l-brand-blue', bg: 'bg-brand-blue/5', label: 'GHI CHÚ', iconColor: 'text-brand-blue' },
                                            { key: '[!TIP]', color: 'border-l-emerald-500', bg: 'bg-emerald-50', label: 'GỢI Ý', iconColor: 'text-emerald-500' },
                                        ];

                                        // We need to look into children to find the text
                                        // ReactMarkdown structure: blockquote -> p -> text
                                        let alertType = null;

                                        // This is a bit tricky with React components as children
                                        // We'll iterate through children (usually indexed as an array or a single node)
                                        const childrenArray = Array.isArray(children) ? children : [children];

                                        for (const child of childrenArray) {
                                            if (child?.props?.children) {
                                                const grandchild = child.props.children;
                                                const text = Array.isArray(grandchild) ? grandchild[0] : grandchild;

                                                if (typeof text === 'string') {
                                                    alertType = alerts.find(a => text.startsWith(a.key));
                                                    if (alertType) break;
                                                }
                                            } else if (typeof child === 'string') {
                                                alertType = alerts.find(a => child.startsWith(a.key));
                                                if (alertType) break;
                                            }
                                        }

                                        if (alertType) {
                                            // Clone children and modify the text node if it starts with the key
                                            const modifiedChildren = React.Children.map(children, (child) => {
                                                if (React.isValidElement(child)) {
                                                    const props = child.props as any;
                                                    if (props.children) {
                                                        const childrenContent = props.children;
                                                        const text = Array.isArray(childrenContent) ? childrenContent[0] : childrenContent;

                                                        if (typeof text === 'string' && text.startsWith(alertType.key)) {
                                                            const cleanText = text.replace(alertType.key, '').trim();
                                                            return React.cloneElement(child, {
                                                                ...props,
                                                                children: Array.isArray(childrenContent)
                                                                    ? [cleanText, ...childrenContent.slice(1)]
                                                                    : cleanText
                                                            } as any);
                                                        }
                                                    }
                                                }
                                                return child;
                                            });

                                            return (
                                                <div className={`my-8 border-l-4 ${alertType.color} ${alertType.bg} p-6 rounded-r-2xl shadow-sm transition-all hover:shadow-md`}>
                                                    <div className={`flex items-center gap-2 mb-3 text-sm font-black uppercase tracking-widest ${alertType.iconColor}`}>
                                                        <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
                                                        {alertType.label}
                                                    </div>
                                                    <div className="text-text-secondary leading-relaxed italic">
                                                        {modifiedChildren}
                                                    </div>
                                                </div>
                                            );
                                        }

                                        return <blockquote className="my-8 border-l-4 border-brand-blue/20 bg-gray-50/50 p-6 italic rounded-r-xl text-text-secondary">{children}</blockquote>;
                                    },
                                    // Handle headers if user complained about H1 styling
                                    h1: ({ children }) => <h1 className="text-4xl md:text-5xl font-black text-brand-blue mt-16 mb-8 leading-tight">{children}</h1>,
                                    h2: ({ children }) => <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mt-12 mb-6 leading-tight border-b border-gray-100 pb-4">{children}</h2>,
                                    h3: ({ children }) => <h3 className="text-2xl font-bold text-brand-blue mt-8 mb-4 leading-tight">{children}</h3>,
                                }}
                            >
                                {post.content}
                            </ReactMarkdown>
                        </div>

                        <div className="mt-12 pt-8 border-t border-gray-100 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <span className="text-sm font-bold text-brand-blue">Chia sẻ:</span>
                                <button className="p-2 bg-gray-50 rounded-full hover:bg-brand-blue hover:text-white transition-colors">
                                    <Share2 className="w-4 h-4" />
                                </button>
                            </div>
                            <Link href="/blog" className="text-brand-blue font-bold hover:text-brand-gold transition-colors">
                                Xem các bài viết khác
                            </Link>
                        </div>
                    </div>

                    {/* Sidebar / CTA */}
                    <div className="lg:w-1/3 space-y-8">
                        <div className="bg-brand-blue text-white p-8 rounded-2xl sticky top-8">
                            <h3 className="text-2xl font-bold mb-4">Tư vấn BĐS Nha Trang</h3>
                            <p className="text-white/80 mb-6 leading-relaxed">
                                Đừng ngần ngại liên hệ với Pháp để nhận thông tin quy hoạch mới nhất và những cơ hội đầu tư an toàn, sinh lời cao.
                            </p>
                            <a href="tel:090" className="block w-full py-3 bg-brand-gold text-brand-blue font-bold rounded-lg text-center hover:bg-white transition-colors mb-4">
                                Gọi: 090x.xxx.xxx
                            </a>
                            <button className="block w-full py-3 border border-white/30 text-white font-bold rounded-lg hover:bg-white/10 transition-colors">
                                Nhắn tin Zalo
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
