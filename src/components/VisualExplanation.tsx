import React from 'react';
import { 
  ShieldCheck, 
  BookOpen, 
  Scale, 
  Flag, 
  Compass, 
  Calculator, 
  HelpCircle, 
  Lightbulb, 
  Users, 
  Sparkles,
  CheckCircle2,
  TrendingUp,
  BrainCircuit,
  Award
} from 'lucide-react';

interface VisualExplanationProps {
  category: 'TWK' | 'TIU' | 'TKP';
  questionNumber: number;
  correctAnswer?: string;
  explanationText: string;
}

export function VisualExplanation({
  category,
  questionNumber,
  correctAnswer,
  explanationText,
}: VisualExplanationProps) {
  // Komponen ilustrasi visual interaktif SVG / Diagram sesuai topik
  const renderVisualCard = () => {
    // 1. TWK Visuals
    if (category === 'TWK') {
      if (questionNumber === 1 || questionNumber === 2 || questionNumber === 11 || questionNumber === 17) {
        return (
          <div className="bg-gradient-to-r from-red-950/60 to-amber-950/40 p-4 rounded-xl border border-red-800/40 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center shrink-0 text-red-400">
              <ShieldCheck className="w-8 h-8 animate-pulse" />
            </div>
            <div className="space-y-1 text-xs">
              <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 font-semibold uppercase tracking-wider text-[10px]">
                Konsep Ideologi Pancasila
              </span>
              <p className="font-semibold text-white text-sm">Landasan Filosofis & Yuridis Bangsa</p>
              <div className="grid grid-cols-5 gap-1 pt-1">
                {['1. Ketuhanan', '2. Kemanusiaan', '3. Persatuan', '4. Kerakyatan', '5. Keadilan'].map((sila, idx) => (
                  <div key={idx} className="bg-slate-900/80 px-1.5 py-1 rounded text-center text-[10px] text-slate-300 border border-slate-700">
                    {sila}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }

      if (questionNumber === 3 || questionNumber === 4 || questionNumber === 7 || questionNumber === 12 || questionNumber === 13 || questionNumber === 21 || questionNumber === 29) {
        return (
          <div className="bg-gradient-to-r from-blue-950/60 to-indigo-950/40 p-4 rounded-xl border border-blue-800/40 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center shrink-0 text-blue-400">
              <Scale className="w-8 h-8" />
            </div>
            <div className="space-y-1 text-xs">
              <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-semibold uppercase tracking-wider text-[10px]">
                Konstitusi & Struktur Lembaga Negara
              </span>
              <p className="font-semibold text-white text-sm">Trias Politika UUD 1945 Pasca Amandemen</p>
              <div className="flex gap-2 pt-1 text-[11px]">
                <div className="flex-1 bg-slate-900/80 p-1.5 rounded border border-blue-500/30 text-center text-blue-300">
                  <span className="font-bold block">Eksekutif</span> Presiden & Kabinet
                </div>
                <div className="flex-1 bg-slate-900/80 p-1.5 rounded border border-teal-500/30 text-center text-teal-300">
                  <span className="font-bold block">Legislatif</span> DPR, DPD, MPR
                </div>
                <div className="flex-1 bg-slate-900/80 p-1.5 rounded border border-purple-500/30 text-center text-purple-300">
                  <span className="font-bold block">Yudikatif</span> MA & MK
                </div>
              </div>
            </div>
          </div>
        );
      }

      // Default TWK: Sejarah & NKRI
      return (
        <div className="bg-gradient-to-r from-amber-950/50 to-orange-950/40 p-4 rounded-xl border border-amber-800/40 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-400">
            <Flag className="w-7 h-7" />
          </div>
          <div className="text-xs space-y-1">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold text-[10px] uppercase">
              Wawasan Kebangsaan & Integritas
            </span>
            <p className="text-white font-medium">Bhinneka Tunggal Ika • NKRI • Sejarah Perjuangan Nasional</p>
            <p className="text-slate-400 text-[11px]">Memperkuat wawasan geopolitik nusantara dan cinta tanah air.</p>
          </div>
        </div>
      );
    }

    // 2. TIU Visuals
    if (category === 'TIU') {
      if ([34, 35, 36, 38, 40, 42, 43, 45, 46, 49, 52, 53, 55, 56, 59, 61, 62, 63, 65].includes(questionNumber)) {
        return (
          <div className="bg-gradient-to-r from-teal-950/60 to-emerald-950/40 p-4 rounded-xl border border-teal-800/40 flex flex-col sm:flex-row items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-teal-600/20 border border-teal-500/40 flex items-center justify-center shrink-0 text-teal-400">
              <Calculator className="w-8 h-8" />
            </div>
            <div className="space-y-1.5 text-xs flex-1">
              <span className="px-2 py-0.5 rounded bg-teal-500/20 text-teal-300 font-semibold uppercase tracking-wider text-[10px]">
                Rumus & Pola Perhitungan Cepat
              </span>
              <p className="font-semibold text-white text-sm">Metode Analisis Numerik</p>
              <div className="bg-slate-900/90 p-2 rounded-lg border border-teal-500/30 text-teal-200 font-mono text-[11px]">
                Kunci Jawaban Tepat: <span className="font-bold text-amber-400 text-sm">[{correctAnswer}]</span>
              </div>
            </div>
          </div>
        );
      }

      // Logika Silogisme & Analogi Kata
      return (
        <div className="bg-gradient-to-r from-cyan-950/60 to-blue-950/40 p-4 rounded-xl border border-cyan-800/40 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-cyan-600/20 border border-cyan-500/40 flex items-center justify-center shrink-0 text-cyan-400">
            <BrainCircuit className="w-7 h-7" />
          </div>
          <div className="text-xs space-y-1">
            <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-semibold text-[10px] uppercase">
              Penalaran Logis & Verbal
            </span>
            <p className="text-white font-medium">Korelasi Premis Mayor, Premis Minor & Hubungan Semantik</p>
            <p className="text-slate-400 text-[11px]">Perhatikan hubungan analogis (A : B = C : D) atau hukum silogisme.</p>
          </div>
        </div>
      );
    }

    // 3. TKP Visuals
    return (
      <div className="bg-gradient-to-r from-amber-950/60 via-purple-950/40 to-slate-900 p-4 rounded-xl border border-amber-800/40 flex flex-col sm:flex-row items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center shrink-0 text-amber-400">
          <Award className="w-8 h-8" />
        </div>
        <div className="space-y-1 text-xs flex-1">
          <div className="flex items-center justify-between">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold uppercase tracking-wider text-[10px]">
              Core Values ASN BerAKHLAK (Bobot Nilai 1 s/d 5)
            </span>
            <span className="text-emerald-400 font-bold text-[11px]">Skor Maksimal: 5 Poin</span>
          </div>
          <p className="font-semibold text-white text-sm">Karakteristik & Integritas Pelayanan Publik</p>
          <div className="flex flex-wrap gap-1.5 pt-1 text-[10px]">
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">Berorientasi Pelayanan</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">Akuntabel</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">Kompeten</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">Harmonis</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">Loyal</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">Adaptif</span>
            <span className="px-2 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300">Kolaboratif</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-3 mt-3">
      {/* Visual Animation / Illustrated Card */}
      {renderVisualCard()}

      {/* Penjelasan Teks */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800/80 text-xs md:text-sm text-slate-300 space-y-1.5">
        <div className="flex items-center gap-1.5 text-blue-400 font-semibold text-xs uppercase tracking-wide">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin" /> Pembahasan Analitis:
        </div>
        <p className="leading-relaxed text-slate-200">{explanationText}</p>
      </div>
    </div>
  );
}

