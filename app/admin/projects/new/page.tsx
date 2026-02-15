"use client";

import { useEffect, useState } from "react";
import { db, storage } from "@/lib/firebase";
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { useRouter } from "next/navigation";
import { Loader2, Upload, X, Plus } from "lucide-react";
import Image from "next/image";

interface BlogPost {
    id: string;
    title: string;
}

export default function NewProjectPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

    // Multi-image state
    const [imageFiles, setImageFiles] = useState<File[]>([]);
    const [previewUrls, setPreviewUrls] = useState<string[]>([]);

    const [formData, setFormData] = useState({
        title: "",
        category: "Shophouse",
        location: "",
        price: "",
        detailedPrice: "",
        status: "Đang mở bán",
        unitCode: "",
        subdivision: "",
        view: "",
        orientation: "",
        landArea: "",
        buildingArea: "",
        highlights: "",
        description: "",
        linkedBlogId: ""
    });

    useEffect(() => {
        const fetchBlogs = async () => {
            try {
                const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
                const querySnapshot = await getDocs(q);
                const blogs = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    title: doc.data().title
                }));
                setBlogPosts(blogs);
            } catch (error) {
                console.error("Error fetching blogs:", error);
            }
        };
        fetchBlogs();
    }, []);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setImageFiles(prev => [...prev, ...files]);

            const urls = files.map(file => URL.createObjectURL(file));
            setPreviewUrls(prev => [...prev, ...urls]);
        }
    };

    const removeImage = (index: number) => {
        setImageFiles(prev => prev.filter((_, i) => i !== index));
        setPreviewUrls(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const imageUrls: string[] = [];

            // Upload images
            for (const file of imageFiles) {
                const storageRef = ref(storage, `projects/${Date.now()}_${file.name}`);
                const snapshot = await uploadBytes(storageRef, file);
                const url = await getDownloadURL(snapshot.ref);
                imageUrls.push(url);
            }

            // Convert highlights string to array
            const highlightsArray = formData.highlights
                .split("\n")
                .map(item => item.trim())
                .filter(item => item !== "");

            await addDoc(collection(db, "projects"), {
                ...formData,
                highlights: highlightsArray,
                images: imageUrls,
                image: imageUrls[0] || "", // Keep legacy field for compatibility
                createdAt: new Date().toISOString(),
            });

            router.push("/admin/projects");
        } catch (error) {
            console.error("Error adding project: ", error);
            alert("Lỗi khi thêm dự án. Vui lòng kiểm tra console.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-800 mb-8">Thêm dự án mới</h1>

            <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                {/* Images Upload */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-4">Hình ảnh dự án (Có thể chọn nhiều)</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {previewUrls.map((url, index) => (
                            <div key={index} className="relative aspect-square rounded-lg overflow-hidden group">
                                <Image src={url} alt={`Preview ${index}`} fill className="object-cover" />
                                <button
                                    type="button"
                                    onClick={() => removeImage(index)}
                                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                        <label className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:bg-gray-50 transition-colors">
                            <Plus className="w-8 h-8 text-gray-400" />
                            <span className="text-xs text-gray-500 mt-2">Thêm ảnh</span>
                            <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" multiple />
                        </label>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Basic Info */}
                    <div className="space-y-6">
                        <h3 className="font-bold text-brand-blue border-b pb-2">Thông tin cơ bản</h3>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tiêu đề dự án</label>
                            <input
                                type="text" required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                placeholder="Ví dụ: Vinhomes Pearl Bay - Shophouse View Biển"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Danh mục</label>
                                <select
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                    value={formData.category}
                                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                                >
                                    <option value="Shophouse">Shophouse</option>
                                    <option value="Căn hộ">Căn hộ</option>
                                    <option value="Đất nền">Đất nền</option>
                                    <option value="Biệt thự">Biệt thự</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Trạng thái</label>
                                <select
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                    value={formData.status}
                                    onChange={e => setFormData({ ...formData, status: e.target.value })}
                                >
                                    <option value="Đang mở bán">Đang mở bán</option>
                                    <option value="Sắp mở bán">Sắp mở bán</option>
                                    <option value="Đã bàn giao">Đã bàn giao</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Vị trí (Hiển thị ngắn)</label>
                            <input
                                type="text" required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                placeholder="Ví dụ: Trần Phú, Nha Trang"
                                value={formData.location}
                                onChange={e => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Giá hiển thị</label>
                                <input
                                    type="text" required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                    placeholder="Ví dụ: 12.25 tỷ"
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Mã căn</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                    placeholder="Ví dụ: LN9-05"
                                    value={formData.unitCode}
                                    onChange={e => setFormData({ ...formData, unitCode: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Technical Specs */}
                    <div className="space-y-6">
                        <h3 className="font-bold text-brand-blue border-b pb-2">Thông số kỹ thuật</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Phân khu</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                    value={formData.subdivision}
                                    onChange={e => setFormData({ ...formData, subdivision: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Hướng</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                    placeholder="Ví dụ: Đông Nam"
                                    value={formData.orientation}
                                    onChange={e => setFormData({ ...formData, orientation: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Tầm view</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                placeholder="Ví dụ: Trực diện biển"
                                value={formData.view}
                                onChange={e => setFormData({ ...formData, view: e.target.value })}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Diện tích đất</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                    placeholder="89.56 m²"
                                    value={formData.landArea}
                                    onChange={e => setFormData({ ...formData, landArea: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Diện tích xây dựng</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                    placeholder="255.1 m²"
                                    value={formData.buildingArea}
                                    onChange={e => setFormData({ ...formData, buildingArea: e.target.value })}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Giá chi tiết (VAT & KPBT)</label>
                            <input
                                type="text"
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                                placeholder="Ví dụ: 11.21 tỷ (Chưa VAT) - 12.25 tỷ (Full)"
                                value={formData.detailedPrice}
                                onChange={e => setFormData({ ...formData, detailedPrice: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                {/* Content & Links */}
                <div className="space-y-6">
                    <h3 className="font-bold text-brand-blue border-b pb-2">Nội dung & Liên kết</h3>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Đặc điểm nổi bật (Mỗi dòng 1 ý)</label>
                        <textarea
                            rows={4}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                            placeholder="Nhập các đặc điểm nổi bật..."
                            value={formData.highlights}
                            onChange={e => setFormData({ ...formData, highlights: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả dự án</label>
                        <textarea
                            rows={6}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Liên kết bài Blog phân tích</label>
                        <select
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
                            value={formData.linkedBlogId}
                            onChange={e => setFormData({ ...formData, linkedBlogId: e.target.value })}
                        >
                            <option value="">-- Không liên kết --</option>
                            {blogPosts.map(blog => (
                                <option key={blog.id} value={blog.id}>{blog.title}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex justify-end gap-4 pt-6 border-t">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="px-8 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium transition-colors"
                    >
                        Hủy
                    </button>
                    <button
                        type="submit"
                        disabled={loading || imageFiles.length === 0}
                        className="px-8 py-3 bg-brand-blue text-white rounded-lg hover:bg-brand-blue/90 font-bold flex items-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
                    >
                        {loading && <Loader2 className="w-5 h-5 animate-spin" />}
                        Tạo dự án mới
                    </button>
                </div>
            </form>
        </div>
    );
}
