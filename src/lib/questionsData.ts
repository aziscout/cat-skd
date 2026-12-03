import { twkQuestions } from './questions/twk';
import { tiuQuestions } from './questions/tiu';
import { tkpQuestions } from './questions/tkp';
import type { QuestionSeed } from './questions/types';

export type {
  FiguralCell,
  FiguralQuestionData,
  FiguralShape,
  FillStyle,
  QuestionOptionSeed,
  QuestionSeed,
  ShapeType,
} from './questions/types';

const KEYS: ('A' | 'B' | 'C' | 'D' | 'E')[] = ['A', 'B', 'C', 'D', 'E'];

/**
 * Mendistribusikan posisi opsi skor 5 (dan skor 1–4) TKP secara deterministik dan merata
 * pada A, B, C, D, E (masing-masing 9 soal dari 45 soal TKP) agar tidak mudah ditebak pola hurufnya.
 */
function balanceTkpOptions(questions: QuestionSeed[]): QuestionSeed[] {
  // Urutan target indeks (0=A .. 4=E) yang tampak acak namun deterministik dan merata (9 per huruf)
  const targetBestIndexPattern = [1, 4, 2, 0, 3, 2, 0, 4, 1, 3, 4, 1, 3, 2, 0];

  return questions.map((q, idx) => {
    const targetBestIdx = targetBestIndexPattern[idx % targetBestIndexPattern.length];
    const currentBestIdx = q.options.findIndex((o) => o.score === 5);
    if (currentBestIdx === -1) return q;

    // Rotasi siklis daftar opsi sehingga skor 5 menempati targetBestIdx
    const shift = (targetBestIdx - currentBestIdx + 5) % 5;
    const rotated = q.options.map((_, i) => {
      const src = q.options[(i - shift + 5) % 5];
      return { ...src, key: KEYS[i] };
    });

    return {
      ...q,
      options: rotated,
    };
  });
}

export const sampleQuestions: QuestionSeed[] = [
  ...twkQuestions,
  ...tiuQuestions,
  ...balanceTkpOptions(tkpQuestions),
];

/**
 * Mengembalikan seluruh 110 soal SKD CPNS 2026 sesuai KepmenPANRB No. 674 Tahun 2026:
 * - 30 TWK (No. 1-30): Nasionalisme, Integritas, Bela Negara, Empat Konsensus Kebangsaan, Bahasa Indonesia
 * - 35 TIU (No. 31-65): Verbal (Silogisme, Penalaran Induktif, Analitis), Numerik (Berhitung, Deret Angka,
 *   Perbandingan Kuantitatif, Soal Cerita), Figural (Serial, Analogi, Penalaran Matriks)
 * - 45 TKP (No. 66-110): Pelayanan Publik, Jejaring Kerja, Sosial Budaya, Adaptasi TIK, Profesionalisme, Anti Radikalisme
 */
export function getAllQuestions(): QuestionSeed[] {
  return sampleQuestions;
}
