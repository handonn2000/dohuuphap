"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export default function About() {
    const features = [
        "Thổ địa Nha Trang: Am hiểu từng con đường, quy hoạch",
        "Tận tâm & Trung thực: Cam kết minh bạch 100% thông tin",
        "Pháp lý minh bạch: Chỉ giới thiệu sản phẩm có sổ đỏ/pháp lý rõ ràng",
        "Hỗ trợ trọn đời: Tư vấn từ lúc mua đến khi bán ra/cho thuê"
    ];

    return (
        <section className="py-24 bg-white overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Image Grid */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-4 translate-y-8">
                                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg bg-gray-100 relative">
                                    {/* Placeholder for lifestyle/working shot - using duplicate for now or I can reuse dohuuphap2 if suitable, but let's stick to a solid color or generic if image not avail. 
                       Actually I have dohuuphap2.jpg which is him at a desk. Perfect. */}
                                    <Image src="/dohuuphap2.jpg" alt="Đỗ Hữu Pháp làm việc" fill className="object-cover" />
                                </div>
                                <div className="aspect-square rounded-2xl overflow-hidden shadow-lg bg-brand-blue/5 flex items-center justify-center">
                                    <div className="text-center p-4">
                                        <span className="block text-4xl font-bold text-brand-blue mb-1">24/7</span>
                                        <span className="text-sm text-text-secondary">Hỗ Trợ Tận Tâm</span>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="aspect-square rounded-2xl overflow-hidden shadow-lg bg-brand-gold/10 flex items-center justify-center">
                                    <div className="text-center p-4">
                                        <span className="block text-4xl font-bold text-brand-gold mb-1">100%</span>
                                        <span className="text-sm text-text-secondary">Thông Tin Thật</span>
                                    </div>
                                </div>
                                <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg bg-gray-100 relative">
                                    <Image src="/dohuuphap1.jpg" alt="Đỗ Hữu Pháp sự kiện" fill className="object-cover" />
                                </div>
                            </div>
                        </div>

                        {/* Decor dots */}
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] border border-gray-100 rounded-full opacity-50" />
                        <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] border border-gray-50 rounded-full opacity-30" />
                    </motion.div>

                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h4 className="text-brand-gold font-bold tracking-widest uppercase mb-4 text-sm">Về Đỗ Hữu Pháp</h4>
                        <h2 className="text-4xl font-bold text-brand-blue mb-6 leading-tight">
                            Người con Nha Trang, <br />
                            Người bạn đồng hành tin cậy.
                        </h2>
                        <p className="text-text-secondary mb-6 leading-relaxed text-lg">
                            Chào bạn, tôi là Pháp. Sinh ra và lớn lên tại thành phố biển này, tôi chứng kiến từng sự thay đổi của Nha Trang qua mỗi con sóng.
                            Với tôi, bất động sản không chỉ là mua bán, mà là câu chuyện về tổ ấm và sự thịnh vượng bền vững.
                        </p>
                        <p className="text-text-secondary mb-8 leading-relaxed">
                            Triết lý làm nghề của tôi gói gọn trong chữ <strong>"THẬT"</strong>. Thông tin thật, giá trị thật và pháp lý thật. Tôi không bán những gì tôi không dám mua.
                        </p>

                        <ul className="space-y-4">
                            {features.map((item, index) => (
                                <li key={index} className="flex items-start gap-3">
                                    <CheckCircle2 className="w-6 h-6 text-brand-gold shrink-0" />
                                    <span className="text-brand-blue font-medium">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="mt-10 pt-8 border-t border-gray-100">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden relative">
                                    <Image src="/dohuuphap2.jpg" alt="Signature" fill className="object-cover" />
                                </div>
                                <div>
                                    <h5 className="font-bold text-brand-blue">Đỗ Hữu Pháp</h5>
                                    <span className="text-sm text-text-secondary">Chuyên gia BĐS Nha Trang</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
