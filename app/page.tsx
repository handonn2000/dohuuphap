import Hero from "@/components/Hero";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Blog from "@/components/Blog";
import ContactBar from "@/components/ContactBar";

export default function Home() {
  return (
    <main className="min-h-screen pb-20">
      <Hero />
      <About />
      <Portfolio />
      <Blog />
      <ContactBar />

      <section className="py-24 bg-brand-blue text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Đăng ký nhận tin tức thị trường</h2>
          <p className="text-brand-gold-light italic mb-8">Nhận phân tích chuyên sâu về BĐS Nha Trang mỗi tuần.</p>

          <div className="max-w-md mx-auto flex gap-2">
            <input
              type="email"
              placeholder="Nhập email của bạn..."
              className="flex-1 px-4 py-3 rounded-lg text-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-gold"
            />
            <button className="px-6 py-3 bg-brand-gold text-brand-blue font-bold rounded-lg hover:bg-brand-gold-light transition-colors">
              Đăng ký
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
