export interface AttemptForRanking {
  id: string;
  userId: string;
  userName: string;
  packageId: string;
  scoreTWK: number;
  scoreTIU: number;
  scoreTKP: number;
  totalScore: number;
  passedTWK: boolean;
  passedTIU: boolean;
  passedTKP: boolean;
  isPassed: boolean;
  startedAt: Date;
  finishedAt: Date | null;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  attemptId: string;
  scoreTWK: number;
  scoreTIU: number;
  scoreTKP: number;
  totalScore: number;
  passedTWK: boolean;
  passedTIU: boolean;
  passedTKP: boolean;
  isPassed: boolean;
  durationSeconds: number;
  finishedAt: string;
  attemptCount: number;
  isCurrentUser: boolean;
}

export function getDurationSeconds(startedAt: Date, finishedAt: Date | null): number {
  if (!finishedAt) return 0;
  return Math.max(0, Math.round((finishedAt.getTime() - startedAt.getTime()) / 1000));
}

/**
 * Comparator resmi pemeringkatan SKD sesuai PermenPANRB No. 18 Tahun 2026 Pasal 28 ayat (5)–(6):
 * 1. Status lulus Nilai Ambang Batas (isPassed = true lebih tinggi)
 * 2. Total nilai SKD tertinggi
 * 3. Nilai TKP tertinggi
 * 4. Nilai TIU tertinggi
 * 5. Nilai TWK tertinggi
 * 6. Durasi pengerjaan lebih cepat
 * 7. Waktu selesai lebih awal
 */
export function compareSkdAttempts(a: AttemptForRanking, b: AttemptForRanking): number {
  if (a.isPassed !== b.isPassed) return a.isPassed ? -1 : 1;
  if (b.totalScore !== a.totalScore) return b.totalScore - a.totalScore;
  if (b.scoreTKP !== a.scoreTKP) return b.scoreTKP - a.scoreTKP;
  if (b.scoreTIU !== a.scoreTIU) return b.scoreTIU - a.scoreTIU;
  if (b.scoreTWK !== a.scoreTWK) return b.scoreTWK - a.scoreTWK;

  const durA = getDurationSeconds(a.startedAt, a.finishedAt);
  const durB = getDurationSeconds(b.startedAt, b.finishedAt);
  if (durA !== durB) return durA - durB;

  const finA = a.finishedAt ? a.finishedAt.getTime() : Number.MAX_SAFE_INTEGER;
  const finB = b.finishedAt ? b.finishedAt.getTime() : Number.MAX_SAFE_INTEGER;
  return finA - finB;
}

/**
 * Mengambil attempt terbaik per userId, mengurutkan berdasarkan aturan resmi,
 * lalu menetapkan nomor peringkat.
 */
export function buildRankedLeaderboard(
  attempts: AttemptForRanking[],
  currentUserId?: string | null
): LeaderboardEntry[] {
  const bestByUser = new Map<string, { best: AttemptForRanking; count: number }>();

  for (const att of attempts) {
    const existing = bestByUser.get(att.userId);
    if (!existing) {
      bestByUser.set(att.userId, { best: att, count: 1 });
    } else {
      existing.count += 1;
      if (compareSkdAttempts(att, existing.best) < 0) {
        existing.best = att;
      }
    }
  }

  const sorted = Array.from(bestByUser.values()).sort((x, y) =>
    compareSkdAttempts(x.best, y.best)
  );

  return sorted.map((item, idx) => ({
    rank: idx + 1,
    userId: item.best.userId,
    name: item.best.userName,
    attemptId: item.best.id,
    scoreTWK: item.best.scoreTWK,
    scoreTIU: item.best.scoreTIU,
    scoreTKP: item.best.scoreTKP,
    totalScore: item.best.totalScore,
    passedTWK: item.best.passedTWK,
    passedTIU: item.best.passedTIU,
    passedTKP: item.best.passedTKP,
    isPassed: item.best.isPassed,
    durationSeconds: getDurationSeconds(item.best.startedAt, item.best.finishedAt),
    finishedAt: (item.best.finishedAt || item.best.startedAt).toISOString(),
    attemptCount: item.count,
    isCurrentUser: !!currentUserId && item.best.userId === currentUserId,
  }));
}
