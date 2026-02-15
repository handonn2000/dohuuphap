"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white">
            {/* Coastal Wave Animation Background */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
                <svg
                    className="absolute bottom-0 w-full h-64 text-brand-blue/10"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1440 320"
                >
                    <motion.path
                        initial={{ d: "M0,192L48,176C96,160,192,128,288,144C384,160,480,224,576,218.7C672,213,768,139,864,122.7C960,107,1056,149,1152,154.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" }}
                        animate={{
                            d: [
                                "M0,192L48,176C96,160,192,128,288,144C384,160,480,224,576,218.7C672,213,768,139,864,122.7C960,107,1056,149,1152,154.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                                "M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,181.3C1248,181,1344,139,1392,117.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z",
                                "M0,192L48,176C96,160,192,128,288,144C384,160,480,224,576,218.7C672,213,768,139,864,122.7C960,107,1056,149,1152,154.7C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                            ]
                        }}
                        transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
                        fill="currentColor"
                    />
                </svg>
            </div>

            <div className="container mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl"
                >
                    <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-brand-gold uppercase bg-brand-gold/10 rounded-full">
                        Chuyên gia Bất động sản Nha Trang
                    </span>
                    <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-brand-blue mb-8">
                        BĐS Thật. <br />
                        <span className="text-brand-gold italic">Giá Thật.</span>
                    </h1>
                    <p className="text-xl text-text-secondary mb-10 leading-relaxed max-w-lg">
                        Am hiểu sâu sắc địa phương, cam kết minh bạch thông tin và mang lại giá trị thực cho nhà đầu tư tại vịnh biển Nha Trang.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-4 bg-brand-blue text-white rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-brand-blue/90 transition-all group"
                        >
                            Xem dự án tiêu biểu
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </motion.div>

                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="relative flex justify-center"
                >
                    <div className="relative w-full aspect-[4/5] max-w-md">
                        {/* Geometric Decorative Elements */}
                        <div className="absolute -top-6 -right-6 w-32 h-32 bg-brand-gold/20 rounded-full blur-3xl animate-pulse" />
                        <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-brand-blue/10 rounded-full blur-3xl animate-pulse delay-700" />

                        <div className="relative z-10 w-full h-full overflow-hidden rounded-2xl shadow-2xl shadow-brand-blue/20 border-8 border-white">
                            <Image
                                src="/dohuuphap1.jpg"
                                alt="Đỗ Hữu Pháp - Chuyên gia BĐS Nha Trang"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-brand-blue cursor-pointer opacity-50 hover:opacity-100 transition-opacity"
            >
                <ChevronDown className="w-8 h-8" />
            </motion.div>
        </section>
    );
}
