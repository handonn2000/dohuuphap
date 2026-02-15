import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin", "vietnamese"],
});

export const metadata: Metadata = {
  title: "Đỗ Hữu Pháp | Chuyên Gia BĐS Nha Trang - BĐS Thật, Giá Thật",
  description: "Hồ sơ năng lực và chia sẻ kiến thức bất động sản tại Nha Trang của chuyên gia Đỗ Hữu Pháp. Minh bạch, uy tín, tận tâm.",
  keywords: ["BĐS Nha Trang", "Đỗ Hữu Pháp", "Vinhomes Pearl Bay", "Mua bán đất Nha Trang", "Tư vấn bất động sản"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${montserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
