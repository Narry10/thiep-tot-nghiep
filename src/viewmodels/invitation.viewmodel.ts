import type { Invitation } from "@/models/invitation.model";

/* ============================================================
 * VIEWMODEL (server) – chuyển Model thành dữ liệu sẵn sàng hiển thị.
 * Seed mép giấy xé giữ đúng thứ tự như bản HTML gốc (17 + i*31).
 * ============================================================ */

const seed = (i: number) => 17 + i * 31;

export const TORN_SEEDS = {
  heroPhoto: seed(0),
  inviteTop: seed(1),
  inviteBottom: seed(2),
  fullPhoto: seed(3),
  youthBack: seed(4),
  youthFront: seed(5),
  albumTop: seed(6),
  albumBottom: seed(7),
  footer: seed(8),
} as const;

export function buildInvitationViewModel(model: Invitation) {
  return {
    ...model,
    /** Nhân đôi cuộn phim để lặp vô hạn liền mạch */
    filmLoop: [...model.filmPhotos, ...model.filmPhotos],
    /** Nhân 4 nhóm lời chúc cho dải chữ chạy */
    marqueeGroups: Array.from({ length: 4 }, (_, i) => i),
    sashLines: [model.graduate.cohort, model.graduate.major, model.graduate.school],
    heroInfoLines: [`KHOÁ ${model.graduate.cohort}`, `NGÀNH ${model.graduate.major}`],
  };
}

export type InvitationViewModel = ReturnType<typeof buildInvitationViewModel>;
