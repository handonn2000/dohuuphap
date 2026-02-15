import { initializeApp } from "firebase/app";
import { getFirestore, updateDoc, doc, getDoc } from "firebase/firestore";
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

const BLOG_ID = "OaUmI43UGYK8Eol5Bvcf";

const updateBranding = async () => {
    try {
        console.log("Updating Blog Post Branding: " + BLOG_ID);
        const blogRef = doc(db, "posts", BLOG_ID);
        const blogDoc = await getDoc(blogRef);

        if (blogDoc.exists()) {
            let content = blogDoc.data().content;

            // Remove the 10 years mention
            content = content.replace(
                "Pháp đã quan sát thị trường Nha Trang hơn 10 năm,",
                "Với sự nhạy bén về quy hoạch và am hiểu sâu sắc thị trường Nha Trang,"
            );

            await updateDoc(blogRef, {
                content: content
            });
            console.log("Blog branding updated successfully.");
        } else {
            console.log("Blog post not found.");
        }

        process.exit(0);
    } catch (error) {
        console.error("Error updating branding:", error);
        process.exit(1);
    }
};

updateBranding();
