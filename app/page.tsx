import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Invite } from "@/components/sections/Invite";

export default function Home() {
  return (
    <>
      {/* لنگر ابتدای صفحه برای دکمهٔ «بازگشت به بالا» در فوتر */}
      <div id="top" />

      <Header />
      <main>
        <Invite />
      </main>
      <Footer />
    </>
  );
}
