import type { Metadata, Viewport } from "next";
import "@fontsource-variable/quicksand";
import "@fontsource/great-vibes";
import "./globals.css";
import { MotionProvider } from "@/views/providers/MotionProvider";
import { FirebaseProvider } from "@/views/providers/FirebaseProvider";

export const metadata: Metadata = {
  title: "Thư mời Lễ Tốt Nghiệp – Bùi Hữu Giang",
  description: "Thân mời bạn đến dự Lễ Tốt Nghiệp của Bùi Hữu Giang – K28 Ngôn ngữ Hàn, Đại học Duy Tân.",
  openGraph: {
    title: "Thư mời Lễ Tốt Nghiệp – Bùi Hữu Giang",
    description: "9:00, Thứ Bảy 26/12/2026 – Hội trường Đại học Duy Tân, Đà Nẵng",
    images: ["/images/g-full.jpg"],
    locale: "vi_VN",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3e0710",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body className="min-h-svh bg-silk font-soft text-ink antialiased">
        <MotionProvider>{children}</MotionProvider>
        <FirebaseProvider />
      </body>
    </html>
  );
}
