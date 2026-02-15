"use client";

import { Phone, MessageCircle, Facebook } from "lucide-react";
import { motion } from "framer-motion";

// Contact information constants - Update these with actual values
const CONTACT_INFO = {
    phone: "0349603348", // Placeholder or real? Using a generic pattern for now if unsure
    zalo: "https://zalo.me/0349603348",
    facebook: "https://www.facebook.com/phap.dohuu",
    messenger: "https://m.me/phap.dohuu"
};

export default function ContactBar() {
    return (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-6 py-3 bg-white/80 backdrop-blur-md border border-white/20 rounded-full shadow-2xl glass-effect">
            <motion.a
                href={`tel:${CONTACT_INFO.phone}`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-brand-blue text-white rounded-full font-bold shadow-lg hover:bg-brand-blue/90"
            >
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">Gọi ngay</span>
            </motion.a>

            <div className="w-px h-6 bg-gray-300" />

            <motion.a
                href={CONTACT_INFO.zalo}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors relative group"
            >
                <span className="sr-only">Zalo</span>
                <div className="font-bold text-xl px-2">Z</div>
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Chat Zalo
                </span>
            </motion.a>

            <motion.a
                href={CONTACT_INFO.facebook}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 text-blue-700 hover:bg-blue-50 rounded-full transition-colors relative group"
            >
                <Facebook className="w-6 h-6" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Facebook
                </span>
            </motion.a>

            <motion.a
                href={CONTACT_INFO.messenger}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="p-2 text-blue-500 hover:bg-blue-50 rounded-full transition-colors relative group"
            >
                <MessageCircle className="w-6 h-6" />
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    Messenger
                </span>
            </motion.a>
        </div>
    );
}
