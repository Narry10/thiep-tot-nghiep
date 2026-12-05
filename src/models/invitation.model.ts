/* ============================================================
 * MODEL – kiểu dữ liệu thuần của thiệp (không phụ thuộc UI)
 * ============================================================ */

export interface Photo {
  src: string;
  alt: string;
  /** CSS object-position, ví dụ "center 30%" */
  position?: string;
}

export interface Graduate {
  name: string;
  cohort: string;
  major: string;
  school: string;
  logo: Photo;
}

export interface EventInfo {
  /** Thời điểm diễn ra lễ (ISO 8601, có múi giờ) */
  isoDate: string;
  timeLabel: string;
  dayLabel: string;
  monthLabel: string;
  yearLabel: string;
  headerDate: string;
  venueLines: string[];
  address: string;
  mapUrl: string;
}

export interface Story {
  title: string;
  paragraphs: string[];
}

export interface Invitation {
  graduate: Graduate;
  event: EventInfo;
  heroTitle: string;
  heroSubtitle: string;
  typingLines: string[];
  heroPhoto: Photo;
  fullPhoto: Photo;
  filmLabel: string;
  filmPhotos: Photo[];
  youthPhoto: Photo;
  youthTitle: string;
  story: Story;
  album: Photo[];
  footerMessages: string[];
  countdownDoneText: string;
  /** Link .mp3 nhạc nền – để trống nếu không dùng */
  musicUrl: string;
}
