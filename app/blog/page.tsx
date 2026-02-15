"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, getDocs } from "firebase/firestore";

interface Post {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    author: string;
    category: string;
    image: string;
}

export default function BlogListPage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const q = query(
                    collection(db, "posts"),
                    orderBy("createdAt", "desc")
                );
                const querySnapshot = await getDocs(q);
                const postsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...doc.data()
                })) as Post[];
                setPosts(postsData);
            } catch (error) {
                console.error("Error fetching posts:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    return (
        <main className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-6">
                <div className="mb-12">
                    <Link href="/" className="inline-flex items-center gap-2 text-brand-blue font-bold hover:text-brand-gold transition-colors mb-8">
                        <ArrowLeft className="w-5 h-5" /> Quay lại trang chủ
                    </Link>
                    <h1 className="text-4xl font-bold text-brand-blue mb-4">Kiến thức & Phân tích</h1>
                    <p className="text-text-secondary max-w-2xl">
                        Chia sẻ kiến thức thực chiến, phân tích thị trường và kinh nghiệm đầu tư bất động sản tại Nha Trang từ chuyên gia Đỗ Hữu Pháp.
                    </p>
                </div>

                {loading ? (
                    <div className="grid md:grid-cols-3 gap-8">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="space-y-4">
                                <div className="aspect-video bg-gray-200 animate-pulse rounded-2xl" />
                                <div className="h-6 bg-gray-200 animate-pulse rounded w-3/4" />
                                <div className="h-4 bg-gray-200 animate-pulse rounded w-full" />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-8">
                        {posts.map((post) => (
                            <Link href={`/blog/${post.id}`} key={post.id} className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                                <div className="aspect-video relative overflow-hidden bg-gray-100">
                                    {post.image ? (
                                        <Image
                                            src={post.image}
                                            alt={post.title}
                                            fill
                                            className="object-cover group-hover:scale-105 transition-transform duration-500"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400">No Image</div>
                                    )}
                                </div>
                                <div className="p-6 flex flex-col flex-1">
                                    <h3 className="text-xl font-bold text-brand-blue mb-3 group-hover:text-brand-gold transition-colors line-clamp-2">
                                        {post.title}
                                    </h3>
                                    <p className="text-text-secondary text-sm line-clamp-3 mb-4 flex-1">
                                        {post.excerpt}
                                    </p>
                                    <span className="text-brand-blue font-bold text-sm">
                                        Đọc chi tiết
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
