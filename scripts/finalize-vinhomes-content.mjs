import { initializeApp } from "firebase/app";
import { getFirestore, updateDoc, doc } from "firebase/firestore";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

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

const PROJECT_ID = "uyTUQAJ7HufB7zFirw73";
const BLOG_ID = "OaUmI43UGYK8Eol5Bvcf";

const finalizeContent = async () => {
    try {
        console.log("Updating Project: " + PROJECT_ID);
        await updateDoc(doc(db, "projects", PROJECT_ID), {
            unitCode: "LN9-05",
            subdivision: "Lam Ngọc",
            view: "View biển trực diện - thoáng vĩnh viễn",
            orientation: "Đông Nam",
            landArea: "89,56 m²",
            buildingArea: "255,1 m²",
            price: "12,25 tỷ",
            detailedPrice: "11,21 tỷ (Chưa VAT & KPBT) - 12,25 tỷ (Đã VAT & KPBT)",
            highlights: [
                "Vị trí vĩnh viễn không bị che chắn",
                "Tiềm năng khai thác Boutique Hotel cực cao",
                "Phong thủy Đông Nam đón cát khí",
                "Giỏ hàng độc quyền từ New City"
            ],
            description: `PHÂN KHU LAM NGỌC\nLN9-05 – VIEW BIỂN TRỰC DIỆN\n\nBạn đang tìm kiếm một tài sản "Thực", giá trị "Thực" trên cung đường Trần Phú? LN9-05 chính là câu trả lời.\n\n- Thuộc phân khu Lam Ngọc – trung tâm sầm uất nhất dự án.\n- View: Nhìn thẳng ra vịnh biển Nha Trang.\n- Vị trí: Chỉ vài bước chân tới cụm 28 Boutique Hotel – nơi tập trung dòng khách du lịch cao cấp.\n- Thông số: Diện tích đất 89,56 m² | Diện tích sàn 255,1 m².\n- Hướng: Đông Nam – phong thủy lý tưởng cho kinh doanh.\n\nĐây không chỉ là một ngôi nhà, đây là cỗ máy sinh lời bền vững.`
        });

        console.log("Updating Blog Post: " + BLOG_ID);
        const blogContent = `# Vinhomes Pearl Bay: "Mỏ Vàng" Cuối Cùng Trên Cung Đường Triệu Đô Trần Phú?

Đừng chỉ nhìn vào giá, hãy nhìn vào **Giá trị thực**. Shophouse LN9-05 tại Vinhomes Pearl Bay không chỉ là một bất động sản, đó là một chiến lược đầu tư dòng tiền thông minh.

## Tại sao LN9-05 lại là "Hoa Hậu" của phân khu Lam Ngọc?

Vị trí view biển trực diện là yếu tố tiên quyết tạo nên giá trị thặng dư. Khác với những căn shophouse khác, LN9-05 sở hữu tầm nhìn vĩnh viễn, không bao giờ bị che chắn bởi các công trình tương lai.

### 📈 Tiềm năng khai thác dòng tiền (ROI)
Nằm ngay sát cụm 28 Boutique Hotel, LN9-05 hưởng trọn tệp khách du lịch trung và cao cấp. Đây là địa điểm lý tưởng để kinh doanh:
- F&B cao cấp (Nhà hàng, Coffee sang trọng).
- Dịch vụ Spa & Chăm sóc sức khỏe.
- Văn phòng đại diện các tập đoàn lớn.

### 💎 Độ khan hiếm của Giỏ hàng độc quyền
Hiện nay, giỏ hàng trực tiếp từ chủ đầu tư gần như đã cạn. LN9-05 là một trong những sản phẩm hiếm hoi thuộc **Giỏ hàng độc quyền của New City**, đảm bảo pháp lý chuẩn chỉnh và mức giá gốc tốt nhất thị trường.

---

## Thông số kỹ thuật chi tiết - Căn LN9-05

> [!IMPORTANT]
> **PHÂN KHU LAM NGỌC - VỊ THẾ ĐỘC BẢN**
>
> - **Mã căn:** LN9-05
> - **View:** Trực diện biển (Thoáng vĩnh viễn)
> - **Hướng:** Đông Nam (Đón gió, phong thủy cực tốt)
> - **Diện tích đất:** 89,56 m²
> - **Diện tích xây dựng:** 255,1 m²
> - **Vị trí:** Cách cụm 28 Boutique Hotel vài bước chân.
> - **Giá bán:** 12,25 tỷ (Đã bao gồm VAT & KPBT)

## Góc nhìn của Đỗ Hữu Pháp

Pháp đã quan sát thị trường Nha Trang hơn 10 năm, và hiếm có dự án nào có sự kết hợp hoàn hảo giữa thương hiệu Vinhomes và vị trí "mặt tiền của mặt tiền" như Pearl Bay. Với mức giá 12,25 tỷ, đây là bài toán đầu tư an toàn tuyệt đối với tiềm năng tăng giá vốn ít nhất 20-30% khi hạ tầng Boutique Hotel đi vào vận hành ổn định.

> [!TIP]
> **HÀNH ĐỘNG NGAY**: Anh/chị quan tâm vị trí đẹp, ưu tiên xem thực tế dự án và nhận bảng phân tích dòng tiền chi tiết, hãy liên hệ ngay với Pháp.

---
**Đỗ Hữu Pháp | Chuyên Gia BĐS Nha Trang**
*BĐS Thật - Giá Thật - Giá Trị Thật*`;

        await updateDoc(doc(db, "posts", BLOG_ID), {
            content: blogContent,
            excerpt: "Phân tích chuyên sâu về tiềm năng ROI và dòng tiền của Shophouse LN9-05 Vinhomes Pearl Bay - Cơ hội đầu tư thực thụ tại Nha Trang."
        });

        console.log("Synchronization complete.");
        process.exit(0);
    } catch (error) {
        console.error("Error finalizing content:", error);
        process.exit(1);
    }
};

finalizeContent();
