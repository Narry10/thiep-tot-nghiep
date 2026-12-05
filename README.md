# Thiệp tốt nghiệp – Bùi Hữu Giang (Next.js)

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Motion (Framer Motion) · TypeScript

## Chạy

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # bản production
```

## Cấu trúc MVVM

```
src/
├─ models/                 # MODEL – dữ liệu thuần
│  ├─ invitation.model.ts  #   kiểu dữ liệu (interface)
│  └─ invitation.data.ts   #   NỘI DUNG THIỆP: tên, ngày giờ, địa điểm, ảnh, lời chúc, nhạc
├─ services/               # logic thuần, không dính React (dễ test)
│  ├─ countdown.service.ts #   tính thời gian còn lại
│  └─ torn-edge.service.ts #   sinh path SVG mép giấy xé
├─ viewmodels/             # VIEWMODEL – trạng thái + hành vi cho View
│  ├─ invitation.viewmodel.ts      # Model → dữ liệu hiển thị (chạy trên server)
│  ├─ useCountdownViewModel.ts     # đếm ngược
│  ├─ useTypewriterViewModel.ts    # chữ tự gõ
│  ├─ useAlbumSliderViewModel.ts   # slider album, autoplay, dots
│  └─ useMusicViewModel.ts         # nút nhạc
├─ views/                  # VIEW – chỉ hiển thị, nhận dữ liệu từ ViewModel
│  ├─ InvitationView.tsx
│  ├─ sections/            #   Hero, Invite, FullPhoto, Youth, Story, Album, Countdown, Footer
│  ├─ components/          #   Reveal, Sash, TornEdge, CoverImage, Typewriter, MusicButton…
│  └─ providers/MotionProvider.tsx
└─ app/                    # Next.js App Router: layout, page, globals.css (Tailwind theme)
```

## Sửa nhanh

- **Nội dung / ngày giờ / ảnh**: `src/models/invitation.data.ts`
- **Nhạc nền**: đặt file vào `public/music/` rồi điền `musicUrl: "/music/ten-bai.mp3"`
- **Màu, font, animation lặp**: khối `@theme` trong `src/app/globals.css`
- **Hiệu ứng xuất hiện khi cuộn**: `src/views/components/Reveal.tsx`

Font Quicksand và Great Vibes được tải qua npm (`@fontsource`), không cần gọi Google Fonts.
