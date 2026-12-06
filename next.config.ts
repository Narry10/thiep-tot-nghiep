import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Xuất tĩnh ra thư mục out/ để Firebase Hosting phục vụ
  output: "export",
  images: {
    formats: ["image/avif", "image/webp"],
    // Export tĩnh không có server tối ưu ảnh
    unoptimized: true,
  },
};

export default nextConfig;
