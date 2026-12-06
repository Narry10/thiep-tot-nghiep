"use client";

import { useEffect } from "react";
import { getFirebaseAnalytics } from "@/lib/firebase";

/** Khởi tạo Firebase Analytics khi trang chạy trên trình duyệt */
export function FirebaseProvider() {
  useEffect(() => {
    getFirebaseAnalytics().catch(() => {
      // Analytics lỗi thì không ảnh hưởng hiển thị thiệp
    });
  }, []);

  return null;
}
