import type { Invitation } from "./invitation.model";

/* ============================================================
 * MODEL – nội dung thiệp. Sửa chữ / ảnh / ngày giờ ở đây.
 * ============================================================ */

export const invitationData: Invitation = {
  graduate: {
    name: "BÙI HỮU GIANG",
    cohort: "K28",
    major: "NGÔN NGỮ HÀN",
    school: "ĐẠI HỌC DUY TÂN",
    logo: { src: "/images/logo-duy-tan.png", alt: "Logo Đại học Duy Tân" },
  },

  event: {
    isoDate: "2026-12-26T09:00:00+07:00",
    timeLabel: "9:00 , THỨ BẢY",
    dayLabel: "26",
    monthLabel: "THÁNG 12",
    yearLabel: "NĂM 2026",
    headerDate: "26 · 12 · 2026",
    venueLines: ["Hội trường", "Đại học Duy Tân"],
    address: "(254 Nguyễn Văn Linh, Thanh Khê, Đà Nẵng)",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=%C4%90%E1%BA%A1i%20h%E1%BB%8Dc%20Duy%20T%C3%A2n%2C%20254%20Nguy%E1%BB%85n%20V%C4%83n%20Linh%2C%20%C4%90%C3%A0%20N%E1%BA%B5ng",
  },

  heroTitle: "TỐT NGHIỆP",
  heroSubtitle: "Hành trình thanh xuân",
  typingLines: ["MỖI KẾT THÚC", "LÀ MỘT KHỞI ĐẦU MỚI..."],

  heroPhoto: { src: "/images/g-full.jpg", alt: "Ảnh tốt nghiệp", position: "30% 20%" },
  fullPhoto: { src: "/images/g-hero.jpg", alt: "", position: "center 25%" },

  filmLabel: "P5 PLUS · 19 · 20 · 21",
  filmPhotos: [
    { src: "/images/g-campus.jpg", alt: "", position: "45% center" },
    { src: "/images/g-stairs.jpg", alt: "", position: "40% center" },
    { src: "/images/g-shoulder.jpg", alt: "", position: "60% center" },
    { src: "/images/g-parking.jpg", alt: "" },
  ],
  youthPhoto: { src: "/images/g-tx.jpg", alt: "", position: "center 40%" },
  youthTitle: "Thanh Xuân",

  story: {
    title: "Đi qua hoài nghi - Giữ lại chính mình",
    paragraphs: [
      "Đại học không chỉ là nơi mình tích luỹ kiến thức, mà còn là nơi mình học cách lớn lên. Những năm tháng ở giảng đường đã mở ra cho mình thật nhiều cơ hội: được thử sức, được sai, được gặp những người bạn giỏi giang và dám bước ra khỏi vùng an toàn của chính mình.",
      "Cũng có những ngày mình chùn bước, hoài nghi bản thân khi nhìn mọi người xung quanh dường như đi nhanh hơn. Áp lực, những lần vấp ngã, những đêm thức trắng trước mùa thi — tất cả từng khiến mình muốn buông.",
      "Nhìn lại, mọi khó khăn rồi cũng qua. Thứ ở lại là những trải nghiệm, những bài học và một phiên bản vững vàng hơn của chính mình. Cảm ơn bạn đã là một phần của hành trình ấy — và hôm nay, mong bạn có mặt để cùng mình khép lại một chương thật đẹp.",
    ],
  },

  album: [
    { src: "/images/g-album-main.jpg", alt: "", position: "center 30%" },
    { src: "/images/g-seated.jpg", alt: "", position: "center 25%" },
    { src: "/images/g-flowers.jpg", alt: "", position: "center 30%" },
    { src: "/images/g-full.jpg", alt: "", position: "center 30%" },
    { src: "/images/g-shoulder.jpg", alt: "", position: "55% center" },
    { src: "/images/g-tx.jpg", alt: "", position: "center 40%" },
    { src: "/images/g-campus.jpg", alt: "", position: "45% center" },
    { src: "/images/g-stairs.jpg", alt: "", position: "40% center" },
  ],

  footerMessages: [
    "Cảm ơn vì đã đồng hành cùng mình suốt những năm tháng thanh xuân",
    "Chúc mọi người luôn mạnh khoẻ, bình an và thật nhiều niềm vui",
    "Mong mọi dự định của bạn đều đơm hoa kết trái",
    "Hẹn gặp bạn vào ngày vui của mình nhé!",
  ],
  countdownDoneText: "Hẹn gặp bạn hôm ấy!",
  musicUrl: "/music/bg.mp3",
};
