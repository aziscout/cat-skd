import React from 'react';
import {
  ShieldCheck,
  Scale,
  Flag,
  Calculator,
  Sparkles,
  BrainCircuit,
  Award,
  BookOpenCheck,
  Shapes,
  ShieldAlert,
  Cpu,
  Users,
  HeartHandshake,
  Briefcase,
  Globe2,
} from 'lucide-react';

interface VisualExplanationProps {
  category: 'TWK' | 'TIU' | 'TKP';
  subCategory?: string | null;
  questionNumber: number;
  correctAnswer?: string;
  explanationText: string;
}

export function VisualExplanation({
  category,
  subCategory,
  correctAnswer,
  explanationText,
}: VisualExplanationProps) {
  const sub = (subCategory || '').toLowerCase();

  const renderVisualCard = () => {
    // 1. TWK Visuals (5 Sub-Materi KepmenPANRB No. 674 Tahun 2026)
    if (category === 'TWK') {
      if (sub.includes('konsensus')) {
        return (
          <div className="bg-gradient-to-r from-red-950/60 to-amber-950/40 p-4 rounded-xl border border-red-800/40 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center shrink-0 text-red-400">
              <Scale className="w-8 h-8" />
            </div>
            <div className="space-y-1 text-xs flex-1">
              <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-semibold uppercase tracking-wider text-[10px]">
                TWK • Empat Konsensus Kebangsaan
              </span>
              <p className="font-semibold text-white text-sm">Landasan Kehidupan Berbangsa & Bernegara</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 pt-1">
                {['Pancasila', 'UUD NRI 1945', 'NKRI', 'Bhinneka Tunggal Ika'].map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-900/80 px-2 py-1 rounded text-center text-[10px] text-slate-200 border border-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      if (sub.includes('bahasa')) {
        return (
          <div className="bg-gradient-to-r from-indigo-950/60 to-blue-950/40 p-4 rounded-xl border border-indigo-800/40 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center shrink-0 text-indigo-400">
              <BookOpenCheck className="w-8 h-8" />
            </div>
            <div className="space-y-1 text-xs flex-1">
              <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-semibold uppercase tracking-wider text-[10px]">
                TWK • Bahasa Indonesia (Kebahasaan & Berbahasa)
              </span>
              <p className="font-semibold text-white text-sm">
                EYD V • Kalimat Efektif • Evaluasi & Refleksi Informasi
              </p>
              <p className="text-slate-400 text-[11px]">
                Mengukur penguasaan bahasa nasional & bahasa negara secara baik dan benar dalam konteks kebijakan publik.
              </p>
            </div>
          </div>
        );
      }

      if (sub.includes('integritas')) {
        return (
          <div className="bg-gradient-to-r from-emerald-950/60 to-teal-950/40 p-4 rounded-xl border border-emerald-800/40 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center shrink-0 text-emerald-400">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <div className="text-xs space-y-1">
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-semibold text-[10px] uppercase">
                TWK • Integritas ASN
              </span>
              <p className="text-white font-medium">
                Selaras Pikiran, Perkataan, Sikap & Tindakan • Antikorupsi
              </p>
              <p className="text-slate-400 text-[11px]">
                Kejujuran, tanggung jawab, konsistensi, keteguhan moral, dan bebas benturan kepentingan.
              </p>
            </div>
          </div>
        );
      }

      if (sub.includes('bela negara')) {
        return (
          <div className="bg-gradient-to-r from-blue-950/60 to-slate-900 p-4 rounded-xl border border-blue-800/40 flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center shrink-0 text-blue-400">
              <Flag className="w-7 h-7" />
            </div>
            <div className="text-xs space-y-1">
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-semibold text-[10px] uppercase">
                TWK • Bela Negara
              </span>
              <p className="text-white font-medium">
                Kedaulatan Negara • Keutuhan Wilayah • Keselamatan Bangsa
              </p>
              <p className="text-slate-400 text-[11px]">
                Aktualisasi 5 nilai dasar bela negara sesuai peran, profesi, dan peraturan perundang-undangan.
              </p>
            </div>
          </div>
        );
      }

      // Nasionalisme (default TWK)
      return (
        <div className="bg-gradient-to-r from-amber-950/50 to-orange-950/40 p-4 rounded-xl border border-amber-800/40 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-400">
            <Flag className="w-7 h-7" />
          </div>
          <div className="text-xs space-y-1">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold text-[10px] uppercase">
              TWK • {subCategory || 'Nasionalisme'}
            </span>
            <p className="text-white font-medium">
              Cinta Tanah Air • Penghargaan Keberagaman • Identitas Nasional
            </p>
            <p className="text-slate-400 text-[11px]">
              Komitmen menjaga persatuan dan kesatuan bangsa dalam mewujudkan tujuan nasional.
            </p>
          </div>
        </div>
      );
    }

    // 2. TIU Visuals (Verbal, Numerik, Figural — KepmenPANRB No. 674 Tahun 2026)
    if (category === 'TIU') {
      if (sub.includes('figural')) {
        return (
          <div className="bg-gradient-to-r from-purple-950/60 to-indigo-950/40 p-4 rounded-xl border border-purple-800/40 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center shrink-0 text-purple-300">
              <Shapes className="w-8 h-8" />
            </div>
            <div className="space-y-1.5 text-xs flex-1">
              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-semibold uppercase tracking-wider text-[10px]">
                TIU • {subCategory}
              </span>
              <p className="font-semibold text-white text-sm">Analisis Pola Spasial & Transformasi Gambar</p>
              <div className="bg-slate-900/90 p-2 rounded-lg border border-purple-500/30 text-purple-200 font-mono text-[11px]">
                Kunci Jawaban Tepat: <span className="font-bold text-amber-400 text-sm">[{correctAnswer}]</span>
              </div>
            </div>
          </div>
        );
      }

      if (sub.includes('numerik')) {
        return (
          <div className="bg-gradient-to-r from-teal-950/60 to-emerald-950/40 p-4 rounded-xl border border-teal-800/40 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-teal-600/20 border border-teal-500/40 flex items-center justify-center shrink-0 text-teal-400">
              <Calculator className="w-8 h-8" />
            </div>
            <div className="space-y-1.5 text-xs flex-1">
              <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-semibold uppercase tracking-wider text-[10px]">
                TIU • {subCategory}
              </span>
              <p className="font-semibold text-white text-sm">Analisis Kuantitatif & Pola Bilangan</p>
              <div className="bg-slate-900/90 p-2 rounded-lg border border-teal-500/30 text-teal-200 font-mono text-[11px]">
                Kunci Jawaban Tepat: <span className="font-bold text-amber-400 text-sm">[{correctAnswer}]</span>
              </div>
            </div>
          </div>
        );
      }

      // Verbal (Silogisme, Penalaran Induktif, Analitis)
      return (
        <div className="bg-gradient-to-r from-cyan-950/60 to-blue-950/40 p-4 rounded-xl border border-cyan-800/40 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center shrink-0 text-cyan-400">
            <BrainCircuit className="w-7 h-7" />
          </div>
          <div className="text-xs space-y-1 flex-1">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-semibold text-[10px] uppercase">
              TIU • {subCategory || 'Kemampuan Verbal'}
            </span>
            <p className="text-white font-medium">
              Penalaran Deduktif (Silogisme) • Induktif • Analitis Variabel
            </p>
            <div className="text-slate-400 text-[11px]">
              Kunci Jawaban Tepat: <span className="font-bold text-amber-400">[{correctAnswer}]</span>
            </div>
          </div>
        </div>
      );
    }

    // 3. TKP Visuals (6 Aspek Resmi KepmenPANRB No. 674 Tahun 2026)
    const tkpIcon = sub.includes('tik') ? (
      <Cpu className="w-7 h-7" />
    ) : sub.includes('radikal') ? (
      <ShieldAlert className="w-7 h-7" />
    ) : sub.includes('jejaring') ? (
      <Users className="w-7 h-7" />
    ) : sub.includes('sosial') ? (
      <Globe2 className="w-7 h-7" />
    ) : sub.includes('profesional') ? (
      <Briefcase className="w-7 h-7" />
    ) : (
      <HeartHandshake className="w-7 h-7" />
    );

    return (
      <div className="bg-gradient-to-r from-amber-950/60 via-purple-950/40 to-slate-900 p-4 rounded-xl border border-amber-800/40 flex flex-col sm:flex-row items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-400">
          {tkpIcon}
        </div>
        <div className="space-y-1 text-xs flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold uppercase tracking-wider text-[10px]">
              TKP • {subCategory || 'Karakteristik Pribadi'} (Skala 1–5)
            </span>
            <span className="text-emerald-400 font-bold text-[11px] flex items-center gap-1">
              <Award className="w-3.5 h-3.5" /> Skor Maksimal: 5 Poin
            </span>
          </div>
          <p className="font-semibold text-white text-sm">Standar Kompetensi Perilaku ASN 2026 (BerAKHLAK)</p>
          <div className="flex flex-wrap gap-1.5 pt-1 text-[10px]">
            {[
              'Pelayanan Publik',
              'Jejaring Kerja',
              'Sosial Budaya',
              'Adaptasi TIK',
              'Profesionalisme',
              'Anti Radikalisme',
            ].map((aspect) => {
              const active = sub.includes(aspect.toLowerCase().split(' ')[0]);
              return (
                <span
                  key={aspect}
                  className={`px-2 py-0.5 rounded border ${
                    active
                      ? 'bg-amber-500/25 border-amber-400/60 text-amber-200 font-bold'
                      : 'bg-slate-800 border-slate-700 text-slate-400'
                  }`}
                >
                  {aspect}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-3 mt-3">
      {renderVisualCard()}

      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-xs md:text-sm text-slate-300 space-y-1.5">
        <div className="flex items-center gap-1.5 text-blue-400 font-semibold text-xs uppercase tracking-wide">
          <Sparkles className="w-4 h-4 text-amber-400" /> Pembahasan Analitis:
        </div>
        <p className="leading-relaxed text-slate-200 whitespace-pre-line">{explanationText}</p>
      </div>
    </div>
  );
}
