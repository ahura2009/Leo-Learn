import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leo Lern — تمرین",
  description: "اپ تمرین انگلیسی لئو لرن",
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return children;
}
