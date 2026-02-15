"use client";

import { useEffect, useState, use } from "react";
import { db, storage } from "@/lib/firebase";
import { doc, getDoc, updateDoc, collection, getDocs, query, orderBy } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { useRouter } from "next/navigation";
import { Loader2, Upload, X, Plus } from "lucide-react";
import Image from "next/image";

interface BlogPost {
    id: string;
    title: string;
}

export default function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);

    // Multi-image state
    const [existingImages, setExistingImages] = useState<string[]>([]);
    const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
    const [newPreviewUrls, setNewPreviewUrls] = useState<string[]>([]);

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
        const fetchData = async () => {
            try {
                // Fetch project
                const docRef = doc(db, "projects", id);
                const docSnap = await getDoc(docRef);

                // Fetch blogs
                const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));
                const blogSnapshot = await getDocs(q);
                setBlogPosts(blogSnapshot.docs.map(doc => ({ id: doc.id, title: doc.data().title })));

                if (docSnap.exists()) {
                    const data = docSnap.data();
                    setFormData({
                        title: data.title || "",
                        category: data.category || "Shophouse",
                        location: data.location || "",
                        price: data.price || "",
                        detailedPrice: data.detailedPrice || "",
                        status: data.status || "Đang mở bán",
                        unitCode: data.unitCode || "",
                        subdivision: data.subdivision || "",
                        view: data.view || "",
                        orientation: data.orientation || "",
                        landArea: data.landArea || "",
                        buildingArea: data.buildingArea || "",
                        highlights: Array.isArray(data.highlights) ? data.highlights.join("\n") : "",
                        description: data.description || "",
                        linkedBlogId: data.linkedBlogId || ""
                    });

                    if (data.images) {
                        setExistingImages(data.images);
                    } else if (data.image) {
                        setExistingImages([data.image]); // Legacy
                    }
                } else {
                    alert("Dự án không tồn tại");
                    router.push("/admin/projects");
                }
            } catch (error) {
                console.error("Error fetching project:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id, router]);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files);
            setNewImageFiles(prev => [...prev, ...files]);

            const urls = files.map(file => URL.createObjectURL(file));
            setNewPreviewUrls(prev => [...prev, ...urls]);
        }
    };

    const removeExistingImage = (url: string) => {
        setExistingImages(prev => prev.filter(img => img !== url));
    };

    const removeNewImage = (index: number) => {
        setNewImageFiles(prev => prev.filter((_, i) => i !== index));
        setNewPreviewUrls(prev => prev.filter((_, i) => i !== index));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            const finalImageUrls = [...existingImages];

            // Upload new images
            for (const file of newImageFiles) {
                const storageRef = ref(storage, `projects/${Date.now()}_${file.name}`);
                const snapshot = await uploadBytes(storageRef, file);
                const url = await getDownloadURL(snapshot.ref);
                finalImageUrls.push(url);
            }

            // Convert highlights string to array
            const highlightsArray = formData.highlights
                .split("\n")
                .map(item => item.trim())
                .filter(item => item !== "");

            const docRef = doc(db, "projects", id);
            await updateDoc(docRef, {
                ...formData,
                highlights: highlightsArray,
                images: finalImageUrls,
                image: finalImageUrls[0] || "", // Keep legacy field
                updatedAt: new Date().toISOString(),
            });

            router.push("/admin/projects");
        } catch (error) {
            console.error("Error updating project: ", error);
            alert("Lỗi khi cập nhật dự án. Vui lòng kiểm tra console.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex h-screen items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-brand-blue" />
            </div>
        );
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-800 mb-8">Chỉnh sửa dự án</h1>

            <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                {/* Images Upload */}
                <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-4">Hình ảnh dự án</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {/* Existing Images */}
                        {existingImages.map((url, index) => (
                            <div key={`exist-${index}`} className="relative aspect-square rounded-lg overflow-hidden group">
                                <Image src={url} alt={`Existing ${index}`} fill className="object-cover" />
                                <button
                                    type="button"
                                    onClick={() => removeExistingImage(url)}
                                    className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                        {/* New Uploads */}
                        {newPreviewUrls.map((url, index) => (
                            <div key={`new-${index}`} className="relative aspect-square rounded-lg overflow-hidden group border-2 border-brand-gold">
                                <Image src={url} alt={`New ${index}`} fill className="object-cover" />
                                <div className="absolute top-1 left-1 bg-brand-gold text-white text-[10px] px-1 rounded font-bold">MỚI</div>
                                <button
                                    type="button"
                                    onClick={() => removeNewImage(index)}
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
                            <label className="block text-sm font-medium text-gray-700 mb-1">Vị trí</label>
                            <input
                                type="text" required
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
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
                                    value={formData.price}
                                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Mã căn</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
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
                                    value={formData.landArea}
                                    onChange={e => setFormData({ ...formData, landArea: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Diện tích xây dựng</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-brand-blue focus:border-brand-blue"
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
                        disabled={saving || (existingImages.length === 0 && newImageFiles.length === 0)}
                        className="px-8 py-3 bg-brand-blue text-white rounded-lg hover:bg-brand-blue/90 font-bold flex items-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all"
                    >
                        {saving && <Loader2 className="w-5 h-5 animate-spin" />}
                        Lưu thay đổi
                    </button>
                </div>
            </form>
        </div>
    );
}
