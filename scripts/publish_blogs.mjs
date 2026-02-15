import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { getStorage, ref, uploadBytes, getDownloadURL } from "firebase/storage";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";

// Load env vars
dotenv.config({ path: ".env.local" });

const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

const postsDir = "/Users/handonn/.gemini/antigravity/brain/840692e9-b492-482e-bf4d-07f584585eef";

const posts = [
    {
        title: "Quy hoạch Nha Trang 2025-2030: \"Cơn lốc\" đô thị hóa và nơi nào là \"long mạch\" cho nhà đầu tư?",
        file: "blog_post_1_quy_hoach.md",
        imageFile: "nha_trang_planning_2040_1771133941545.png",
        excerpt: "Nha Trang đang thay da đổi thịt với quy hoạch đến năm 2040. Khám phá các trục phát triển phía Tây và phía Bắc để tìm kiếm cơ hội đầu tư bền vững."
    },
    {
        title: "BĐS Nghỉ dưỡng Nha Trang: Thời của \"Sát thủ săn tin\" hay \"Kẻ gieo hạt\" bền vững?",
        file: "blog_post_2_nghi_duong.md",
        imageFile: "nha_trang_resort_investment_1771133955989.png",
        excerpt: "Phân tích xu hướng đầu tư nghỉ dưỡng tại Nha Trang năm 2025. Lựa chọn giữa lướt sóng ngắn hạn hay xây dựng dòng tiền bền vững."
    },
    {
        title: "\"Xương máu\" đất nền Nha Trang: Đừng để \"tiền mất tật mang\" vì những lời hứa hão",
        file: "blog_post_3_rui_ro.md",
        imageFile: "nha_trang_land_plot_risk_1771133973757.png",
        excerpt: "Kinh nghiệm thực chiến giúp nhà đầu tư tránh bẫy quy hoạch và rủi ro pháp lý khi mua đất nền vùng ven Nha Trang."
    }
];

async function publish() {
    for (const post of posts) {
        console.log(`Publishing: ${post.title}`);

        // 1. Read content
        const content = fs.readFileSync(path.join(postsDir, post.file), "utf-8");

        // 2. Upload image
        const imagePath = path.join(postsDir, post.imageFile);
        const imageBuffer = fs.readFileSync(imagePath);
        const storageRef = ref(storage, `posts/${Date.now()}_${post.imageFile}`);
        console.log(`Uploading image: ${post.imageFile}...`);
        const snapshot = await uploadBytes(storageRef, imageBuffer);
        const imageUrl = await getDownloadURL(snapshot.ref);
        console.log(`Image uploaded: ${imageUrl}`);

        // 3. Add to Firestore
        console.log(`Adding to Firestore...`);
        await addDoc(collection(db, "posts"), {
            title: post.title,
            excerpt: post.excerpt,
            content: content,
            date: new Date().toLocaleDateString('en-GB'),
            image: imageUrl,
            createdAt: new Date().toISOString()
        });

        console.log(`Successfully published: ${post.title}`);
    }
    process.exit(0);
}

publish().catch(err => {
    console.error(err);
    process.exit(1);
});
