import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Proof } from "@/components/sections/Proof";
import { Why } from "@/components/sections/Why";
import { Method } from "@/components/sections/Method";
import { Companion } from "@/components/sections/Companion";
import { Path } from "@/components/sections/Path";
import { Scenarios } from "@/components/sections/Scenarios";
import { Pricing } from "@/components/sections/Pricing";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";
import { SITE } from "@/lib/site";

/* داده‌ساختاریافته — فقط چیزهایی که در صفحه هست و درست است */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: SITE.name,
      url: `https://${SITE.domain}/`,
      inLanguage: "fa-IR",
    },
    {
      "@type": "Course",
      name: "سفارش در کافه — تمرین انگلیسی",
      description:
        "درس تعاملی سفارش نوشیدنی در کافه: گوش دادن، انتخاب جمله، ساختن جمله و گفت‌وگو با لئو. حدود ۱۱ دقیقه.",
      inLanguage: "fa-IR",
      teaches: "سفارش در کافه و پرسیدن قیمت به انگلیسی",
      provider: {
        "@type": "Organization",
        name: SITE.name,
        url: `https://${SITE.domain}/`,
      },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "IRR",
        availability: "https://schema.org/InStock",
      },
    },
  ],
};

export default function Home() {
  return (
    <>
      {/* لنگر ابتدای صفحه برای دکمهٔ «بازگشت به بالا» در فوتر */}
      <div id="top" />

      <script
        type="application/ld+json"
        // دادهٔ ثابت و ساختهٔ خودمان است، نه ورودی کاربر
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />
      <main>
        <Hero />
        <Proof />
        <Why />
        <Method />
        <Companion />
        <Path />
        <Scenarios />
        <Pricing />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
