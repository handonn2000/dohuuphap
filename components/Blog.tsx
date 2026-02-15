"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Calendar, User } from "lucide-react";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";

interface Post {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    author: string;
    category: string;
    image: string;
}

export default function Blog() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const q = query(
                    collection(db, "posts"),
                    orderBy("createdAt", "desc"),
                    limit(3)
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
        <section className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between mb-12">
                    <div>
                        <h4 className="text-brand-gold font-bold tracking-widest uppercase mb-4 text-sm">Góc Chuyên Gia</h4>
                        <h2 className="text-4xl font-bold text-brand-blue">Kiến thức & Phân tích</h2>
                    </div>
                    <Link href="/blog" className="hidden md:flex items-center gap-2 text-brand-blue font-bold hover:gap-4 transition-all">
                        Xem tất cả bài viết <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {loading ? (
                        [...Array(3)].map((_, i) => (
                            <div key={i} className="space-y-4">
                                <div className="aspect-video bg-gray-200 animate-pulse rounded-2xl" />
                                <div className="h-6 bg-gray-200 animate-pulse rounded w-3/4" />
                                <div className="h-4 bg-gray-200 animate-pulse rounded w-full" />
                            </div>
                        ))
                    ) : (
                        posts.map((post, index) => (
                            <Link href={`/blog/${post.id}`} key={post.id} className="group cursor-pointer block">
                                <article>
                                    <div className="aspect-video rounded-2xl overflow-hidden mb-6 bg-gray-100 relative">
                                        {post.image ? (
                                            <Image
                                                src={post.image}
                                                alt={post.title}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-400">
                                                No Image
                                            </div>
                                        )}
                                        <div className="absolute inset-0 bg-brand-blue/10 group-hover:bg-transparent transition-all" />
                                    </div>

                                    <div className="space-y-3">
                                        <h3 className="text-xl font-bold text-brand-blue group-hover:text-brand-gold transition-colors line-clamp-2">
                                            {post.title}
                                        </h3>
                                        <p className="text-text-secondary line-clamp-3 leading-relaxed">
                                            {post.excerpt}
                                        </p>
                                        <div className="pt-2">
                                            <span className="text-brand-blue font-bold text-sm border-b-2 border-brand-blue/0 group-hover:border-brand-blue transition-all">
                                                Đọc tiếp
                                            </span>
                                        </div>
                                    </div>
                                </article>
                            </Link>
                        ))
                    )}
                    {!loading && posts.length === 0 && (
                        <div className="col-span-full text-center py-12 text-gray-500">
                            Chưa có bài viết nào được đăng tải.
                        </div>
                    )}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-brand-blue font-bold">
                        Xem tất cả bài viết <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
