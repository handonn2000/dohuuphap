import { initializeApp } from "firebase/app";
import { getFirestore, collection, query, where, getDocs, updateDoc, doc } from "firebase/firestore";
import "dotenv/config";

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderID: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const updateData = async () => {
    try {
        console.log("Searching for Vinhomes Pearl Bay project and blog post...");

        // 1. Update Project
        const projectQuery = query(collection(db, "projects"), where("title", "==", "Vinhomes Pearl Bay - Shophouse View Biển \"Triệu Đô\""));
        const projectSnapshot = await getDocs(projectQuery);

        if (!projectSnapshot.empty) {
            const projectDoc = projectSnapshot.docs[0];
            await updateDoc(doc(db, "projects", projectDoc.id), {
                unitCode: "LN9-05",
                subdivision: "Lam Ngọc",
                view: "View biển trực diện - thoáng vĩnh viễn",
                orientation: "Đông Nam",
                landArea: "89,56 m²",
                buildingArea: "255,1 m²",
                detailedPrice: "11,21 tỷ (Chưa VAT & KPBT) - 12,25 tỷ (Đã VAT & KPBT)",
                highlights: [
                    "Cách cụm 28 Boutique Hotel vài bước chân",
                    "Lượng khách du lịch ổn định",
                    "Phong thủy đẹp - Đón gió biển",
                    "Giỏ hàng độc quyền New City"
                ],
                description: `PHÂN KHU LAM NGỌC\nLN9-05 – VIEW BIỂN TRỰC DIỆN\n\n- Thuộc phân khu Lam Ngọc – dự án Vinhomes Pearl Bay\n- Mã căn: LN9-05\n- View: Nhìn thẳng ra biển – thoáng vĩnh viễn\n- Cách cụm 28 Boutique Hotel vài bước chân – lượng khách du lịch ổn định\n- Hướng Đông Nam – đón gió biển, phong thủy đẹp\n- Diện tích đất: 89,56 m²\n- Diện tích xây dựng: 255,1 m²\n- Giá chưa VAT & KPBT: 11,21 tỷ\n- Giá đã VAT & KPBT: 12,25 tỷ\n- Giỏ hàng độc quyền New City\n\nPhù hợp khai thác lưu trú – kinh doanh dịch vụ – hoặc giữ tài sản ven biển lâu dài.\nAnh/chị quan tâm vị trí đẹp, view thật – em gửi thêm hình thực tế và chính sách cụ thể ạ.`
            });
            console.log("Project updated successfully.");
        } else {
            console.log("Project not found.");
        }

        // 2. Update Blog Post
        const blogQuery = query(collection(db, "posts"), where("title", "==", "Vinhomes Pearl Bay: \"Mỏ Vàng\" Cuối Cùng Trên Cung Đường Triệu Đô Trần Phú?"));
        const blogSnapshot = await getDocs(blogQuery);

        if (!blogSnapshot.empty) {
            const blogDoc = blogSnapshot.docs[0];
            const currentContent = blogDoc.data().content;

            // Check if already updated to avoid double appending
            if (!currentContent.includes("## Thông số kỹ thuật chi tiết")) {
                const updatedContent = currentContent + `\n\n## Thông số kỹ thuật chi tiết - Căn LN9-05\n\n> [!IMPORTANT]\n> **PHÂN KHU LAM NGỌC - VỊ THẾ ĐỘC BẢN**\n>\n> - **Mã căn:** LN9-05\n> - **View:** Trực diện biển (Thoáng vĩnh viễn)\n> - **Hướng:** Đông Nam (Đón gió, phong thủy cực tốt)\n> - **Diện tích đất:** 89,56 m²\n> - **Diện tích xây dựng:** 255,1 m²\n> - **Vị trí chiến lược:** Vài bước chân đến cụm 28 Boutique Hotel sầm uất.\n> - **Giá bán:** 12,25 tỷ (Đã bao gồm VAT & KPBT)\n\nPháp đánh giá đây là mức giá cực kỳ cạnh tranh cho một bất động sản ven biển có pháp lý chuẩn chỉnh và vị trí "vàng" như thế này. Đặc biệt, đây là **Giỏ hàng độc quyền New City**, cơ hội không dành cho số đông.`;

                await updateDoc(doc(db, "posts", blogDoc.id), {
                    content: updatedContent
                });
                console.log("Blog post updated successfully.");
            } else {
                console.log("Blog post already updated.");
            }
        } else {
            console.log("Blog post not found.");
        }

        process.exit(0);
    } catch (error) {
        console.error("Error updating data:", error);
        process.exit(1);
    }
};

updateData();
