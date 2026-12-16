import type { MetadataRoute } from "next";

/* مانیفست PWA برای اپ موبایل. مسیرها با basePath گیت‌هاب پیجز هماهنگ‌اند.
   خروجی استاتیک requires force-static روی مسیر مانیفست. */
export const dynamic = "force-static";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Leo Lern — تمرین انگلیسی",
    short_name: "Leo Lern",
    description: "اپ تمرین انگلیسی لئو لرن",
    lang: "fa",
    dir: "rtl",
    id: `${base}/App/`,
    start_url: `${base}/App/`,
    scope: `${base}/`,
    display: "standalone",
    orientation: "portrait",
    background_color: "#171717",
    theme_color: "#171717",
    icons: [
      { src: `${base}/images/pwa/icon-192.png`, sizes: "192x192", type: "image/png", purpose: "any" },
      { src: `${base}/images/pwa/icon-512.png`, sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: `${base}/images/pwa/icon-maskable-512.png`,
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
