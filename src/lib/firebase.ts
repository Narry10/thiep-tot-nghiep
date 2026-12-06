import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";

// Cấu hình Firebase web (không phải khoá bí mật – an toàn khi đưa lên client)
const firebaseConfig = {
  apiKey: "AIzaSyCD0lCv0EDuiXR7_bWVHONXwkXxHmMs04E",
  authDomain: "thiep-tot-nghiep-2cf11.firebaseapp.com",
  projectId: "thiep-tot-nghiep-2cf11",
  storageBucket: "thiep-tot-nghiep-2cf11.firebasestorage.app",
  messagingSenderId: "516693140105",
  appId: "1:516693140105:web:67f7c495482061ca4cdc58",
  measurementId: "G-YF5NGCHFP4",
};

export const firebaseApp = getApps().length ? getApp() : initializeApp(firebaseConfig);

/** Analytics chỉ chạy ở trình duyệt và khi môi trường hỗ trợ */
export async function getFirebaseAnalytics(): Promise<Analytics | null> {
  if (typeof window === "undefined") return null;
  if (!(await isSupported())) return null;
  return getAnalytics(firebaseApp);
}
