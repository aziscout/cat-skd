'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Home, 
  BookOpen, 
  Check, 
  X,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Filter,
  Trophy
} from 'lucide-react';
import { VisualExplanation } from '@/components/VisualExplanation';
import { FiguralCellSvg, FiguralQuestionDisplay } from '@/components/FiguralRenderer';
import type { FiguralCell, FiguralQuestionData } from '@/lib/questions/types';

interface QuestionOption {
  key: string;
  text: string;
  score?: number;
  figure?: FiguralCell;
}

interface Question {
  id: string;
  number: number;
  category: 'TWK' | 'TIU' | 'TKP';
  subCategory?: string | null;
  text: string;
  figureData?: FiguralQuestionData | null;
  options: QuestionOption[];
  correctAnswer?: string;
  explanation?: string;
}

interface UserAnswer {
  questionId: string;
  selectedAnswer: string | null;
  scoreGained: number;
  isDoubtful: boolean;
}

interface AttemptDetail {
  id: string;
  startedAt: string;
  finishedAt: string;
  scoreTWK: number;
  scoreTIU: number;
  scoreTKP: number;
  totalScore: number;
  correctTWK: number;
  wrongTWK: number;
  correctTIU: number;
  wrongTIU: number;
  passedTWK: boolean;
  passedTIU: boolean;
  passedTKP: boolean;
  isPassed: boolean;
  package: {
    id: string;
    title: string;
  };
  answers: UserAnswer[];
}

export default function ExamResultPage({
  params,
}: {
  params: Promise<{ attemptId: string }>;
}) {
  const { attemptId } = use(params);
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState<AttemptDetail | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  // Tab kategori aktif (TWK, TIU, TKP)
  const [activeTab, setActiveTab] = useState<'TWK' | 'TIU' | 'TKP'>('TWK');
  // Nomor soal terpilih di dalam tab tersebut
  const [selectedQuestionNumber, setSelectedQuestionNumber] = useState<number>(1);
  const [retrying, setRetrying] = useState(false);

  useEffect(() => {
    fetchResult();
  }, [attemptId]);

  const fetchResult = async () => {
    try {
      const res = await fetch(`/api/exams/${attemptId}`);
      if (!res.ok) {
        router.push('/dashboard');
        return;
      }
      const data = await res.json();
      setAttempt(data.attempt);
      setQuestions(data.questions || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleRetakeExam = async () => {
    if (!attempt) return;
    setRetrying(true);
    try {
      const res = await fetch('/api/exams/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageId: attempt.package.id }),
      });
      const data = await res.json();
      if (res.ok && data.attemptId) {
        router.push(`/exam/${data.attemptId}`);
      } else {
        alert(data.error || 'Gagal mengulang tes');
        setRetrying(false);
      }
    } catch (err) {
      console.error(err);
      setRetrying(false);
    }
  };

  // Saat ganti tab kategori, arahkan langsung ke nomor soal pertama kategori itu
  const handleTabChange = (tab: 'TWK' | 'TIU' | 'TKP') => {
    setActiveTab(tab);
    if (tab === 'TWK') setSelectedQuestionNumber(1);
    else if (tab === 'TIU') setSelectedQuestionNumber(31);
    else if (tab === 'TKP') setSelectedQuestionNumber(66);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-400">Menghitung Hasil Ujian Anda...</p>
        </div>
      </div>
    );
  }

  if (!attempt) return null;

  // Siapkan map jawaban peserta
  const answersMap = new Map<string, UserAnswer>();
  attempt.answers.forEach((ans) => {
    answersMap.set(ans.questionId, ans);
  });

  // Filter soal khusus untuk tab kategori aktif
  const currentCategoryQuestions = questions.filter((q) => q.category === activeTab);
  const activeQuestion = currentCategoryQuestions.find((q) => q.number === selectedQuestionNumber) || currentCategoryQuestions[0];

  const currentQIndexInTab = currentCategoryQuestions.findIndex((q) => q.number === (activeQuestion?.number || 0));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-8 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Banner Hasil Ujian */}
        <div className={`p-8 rounded-3xl border text-center shadow-2xl relative overflow-hidden ${
          attempt.isPassed
            ? 'bg-gradient-to-br from-emerald-950/80 via-slate-900 to-slate-900 border-emerald-500/40'
            : 'bg-gradient-to-br from-rose-950/80 via-slate-900 to-slate-900 border-rose-500/40'
        }`}>
          <div className="inline-flex items-center justify-center p-3 rounded-2xl mb-4 shadow-lg border border-white/10">
            {attempt.isPassed ? (
              <CheckCircle2 className="w-12 h-12 text-emerald-400" />
            ) : (
              <XCircle className="w-12 h-12 text-rose-400" />
            )}
          </div>

          <h1 className="text-2xl md:text-4xl font-extrabold text-white mb-2">
            {attempt.isPassed ? 'SELAMAT! ANDA LOLOS PASSING GRADE' : 'BELUM MEMENUHI PASSING GRADE'}
          </h1>
          <p className="text-sm md:text-base text-slate-300 max-w-2xl mx-auto">
            {attempt.isPassed
              ? 'Nilai Anda pada ketiga sub-tes (TWK, TIU, TKP) telah melampaui ambang batas resmi BKN. Pertahankan terus performa Anda!'
              : 'Jangan berkecil hati, Anda dapat meninjau pembahasan tiap kategori di bawah dan mengulang simulasi tes kapan saja.'}
          </p>

          <div className="mt-6 inline-block bg-slate-900/90 border border-slate-700/80 rounded-2xl px-8 py-4 shadow-inner">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-semibold block">
              TOTAL NILAI AKHIR ANDA
            </span>
            <span className={`text-4xl md:text-5xl font-black ${
              attempt.isPassed ? 'text-emerald-400' : 'text-blue-400'
            }`}>
              {attempt.totalScore}
            </span>
            <span className="text-xs text-slate-500 block mt-1">Skor Maksimal: 550</span>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={handleRetakeExam}
              disabled={retrying}
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-semibold rounded-xl flex items-center gap-2 shadow-lg transition cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {retrying ? 'Mempersiapkan...' : 'Ulangi Tes Ini'}
            </button>
            <Link
              href="/leaderboard"
              className="px-6 py-2.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 font-semibold rounded-xl flex items-center gap-2 border border-amber-500/40 transition"
            >
              <Trophy className="w-4 h-4" /> Lihat Peringkat Leaderboard
            </Link>
            <Link
              href="/dashboard"
              className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold rounded-xl flex items-center gap-2 border border-slate-700 transition"
            >
              <Home className="w-4 h-4" /> Kembali ke Dashboard
            </Link>
          </div>
        </div>

        {/* Ringkasan Nilai Per Subtes & Passing Grade */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* TWK Card */}
          <div 
            onClick={() => handleTabChange('TWK')}
            className={`p-6 rounded-2xl border cursor-pointer transition relative ${
              activeTab === 'TWK'
                ? 'bg-blue-950/40 border-blue-500 ring-2 ring-blue-500/30'
                : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Subtes 1 (30 Soal)</span>
                <h3 className="text-lg font-bold text-white">TWK (Wawasan Kebangsaan)</h3>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${
                attempt.passedTWK
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
              }`}>
                {attempt.passedTWK ? 'LULUS PG' : 'TIDAK LULUS'}
              </span>
            </div>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-white">{attempt.scoreTWK}</span>
              <span className="text-xs text-slate-400 ml-2">/ Target PG: 65</span>
            </div>
            <p className="text-xs text-blue-300 font-medium mt-2">
              Benar: {attempt.correctTWK} • Salah/Kosong: {30 - attempt.correctTWK}
            </p>
          </div>

          {/* TIU Card */}
          <div 
            onClick={() => handleTabChange('TIU')}
            className={`p-6 rounded-2xl border cursor-pointer transition relative ${
              activeTab === 'TIU'
                ? 'bg-teal-950/40 border-teal-500 ring-2 ring-teal-500/30'
                : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-xs font-bold text-teal-400 uppercase tracking-wider">Subtes 2 (35 Soal)</span>
                <h3 className="text-lg font-bold text-white">TIU (Intelegensia Umum)</h3>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${
                attempt.passedTIU
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
              }`}>
                {attempt.passedTIU ? 'LULUS PG' : 'TIDAK LULUS'}
              </span>
            </div>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-white">{attempt.scoreTIU}</span>
              <span className="text-xs text-slate-400 ml-2">/ Target PG: 80</span>
            </div>
            <p className="text-xs text-teal-300 font-medium mt-2">
              Benar: {attempt.correctTIU} • Salah/Kosong: {35 - attempt.correctTIU}
            </p>
          </div>

          {/* TKP Card */}
          <div 
            onClick={() => handleTabChange('TKP')}
            className={`p-6 rounded-2xl border cursor-pointer transition relative ${
              activeTab === 'TKP'
                ? 'bg-amber-950/40 border-amber-500 ring-2 ring-amber-500/30'
                : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Subtes 3 (45 Soal)</span>
                <h3 className="text-lg font-bold text-white">TKP (Karakteristik Pribadi)</h3>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${
                attempt.passedTKP
                  ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
              }`}>
                {attempt.passedTKP ? 'LULUS PG' : 'TIDAK LULUS'}
              </span>
            </div>
            <div className="my-3">
              <span className="text-3xl font-extrabold text-white">{attempt.scoreTKP}</span>
              <span className="text-xs text-slate-400 ml-2">/ Target PG: 166</span>
            </div>
            <p className="text-xs text-amber-300 font-medium mt-2">
              Akumulasi Skor: {attempt.scoreTKP} dari maks 225 poin
            </p>
          </div>
        </div>

        {/* Section Pembahasan Interaktif Per Kategori (TWK, TIU, TKP) */}
        <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          {/* Header Tab Kategori */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-blue-400" /> 
                Pembahasan & Ilustrasi Jawaban Soal
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Pilih kategori sub-tes dan klik nomor soal untuk melihat pembahasan analitis lengkap dengan ilustrasi visual.
              </p>
            </div>

            {/* 3 Tab Kategori Utama */}
            <div className="flex items-center gap-2 p-1.5 bg-slate-950 rounded-xl border border-slate-800">
              <button
                onClick={() => handleTabChange('TWK')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === 'TWK'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                TWK (No 1-30)
              </button>
              <button
                onClick={() => handleTabChange('TIU')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === 'TIU'
                    ? 'bg-teal-600 text-white shadow-md shadow-teal-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                TIU (No 31-65)
              </button>
              <button
                onClick={() => handleTabChange('TKP')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  activeTab === 'TKP'
                    ? 'bg-amber-600 text-white shadow-md shadow-amber-500/20'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                TKP (No 66-110)
              </button>
            </div>
          </div>

          {/* Grid Navigasi Nomor Soal Khusus Kategori Terpilih */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-blue-400" />
                Pilih Nomor Soal {activeTab}:
              </span>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Jawaban Tepat / Poin Penuh
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Kurang Tepat
                </span>
              </div>
            </div>

            {/* Nomor Buttons Grid */}
            <div className="grid grid-cols-6 sm:grid-cols-10 md:grid-cols-15 gap-2">
              {currentCategoryQuestions.map((q) => {
                const userAns = answersMap.get(q.id);
                const isSelected = q.number === (activeQuestion?.number || 0);
                const isTKP = q.category === 'TKP';
                const isCorrect = isTKP
                  ? (userAns?.scoreGained || 0) >= 4
                  : userAns?.selectedAnswer === q.correctAnswer;

                let btnStyle = isCorrect
                  ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                  : 'bg-rose-950/40 border-rose-500/50 text-rose-300';

                if (isSelected) {
                  btnStyle = 'bg-blue-600 border-blue-400 text-white font-bold ring-2 ring-blue-400/50 scale-105 shadow-md';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setSelectedQuestionNumber(q.number)}
                    className={`h-9 rounded-lg border text-xs font-semibold flex items-center justify-center transition cursor-pointer ${btnStyle}`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Konten Detail Soal & Ilustrasi Visual */}
          {activeQuestion && (() => {
            const userAns = answersMap.get(activeQuestion.id);
            const userChoice = userAns?.selectedAnswer;
            const isTKP = activeQuestion.category === 'TKP';
            const isCorrect = !isTKP && userChoice === activeQuestion.correctAnswer;

            return (
              <div className="bg-slate-950/70 border border-slate-800 rounded-2xl p-6 space-y-6 mt-4">
                {/* Header Nomor & Status Hasil */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-lg bg-blue-600 text-white font-bold text-sm">
                      Soal Nomor {activeQuestion.number}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded text-xs font-semibold ${
                      activeQuestion.category === 'TWK'
                        ? 'bg-blue-500/20 text-blue-300'
                        : activeQuestion.category === 'TIU'
                        ? 'bg-teal-500/20 text-teal-300'
                        : 'bg-amber-500/20 text-amber-300'
                    }`}>
                      {activeQuestion.category}
                    </span>
                    {activeQuestion.subCategory && (
                      <span className="px-2.5 py-0.5 rounded text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                        {activeQuestion.subCategory}
                      </span>
                    )}
                  </div>

                  <div className="text-xs font-semibold">
                    {isTKP ? (
                      <span className="text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/30">
                        Skor Anda: <strong>{userAns?.scoreGained || 0} / 5 Poin</strong>
                      </span>
                    ) : isCorrect ? (
                      <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/30 flex items-center gap-1.5">
                        <Check className="w-4 h-4" /> Jawaban Anda Benar (+5)
                      </span>
                    ) : (
                      <span className="text-rose-400 bg-rose-500/10 px-3 py-1.5 rounded-lg border border-rose-500/30 flex items-center gap-1.5">
                        <X className="w-4 h-4" /> Jawaban Anda Belum Tepat (0)
                      </span>
                    )}
                  </div>
                </div>

                {/* Teks Soal */}
                <div className="text-base md:text-lg leading-relaxed text-slate-100 font-medium whitespace-pre-line">
                  {activeQuestion.text}
                </div>

                {/* Diagram Figural (Khusus TIU Figural) */}
                {activeQuestion.figureData && (
                  <FiguralQuestionDisplay data={activeQuestion.figureData} />
                )}

                {/* Pilihan Jawaban */}
                <div className="space-y-2.5">
                  {activeQuestion.options.map((opt) => {
                    const isUserSelected = userChoice === opt.key;
                    const isTheCorrectKey = !isTKP && activeQuestion.correctAnswer === opt.key;
                    const isMaxTKP = isTKP && opt.score === 5;

                    let optStyle = 'bg-slate-900/60 border-slate-800 text-slate-300';
                    if (isTheCorrectKey || isMaxTKP) {
                      optStyle = 'bg-emerald-950/40 border-emerald-500/50 text-emerald-200';
                    } else if (isUserSelected && !isCorrect && !isTKP) {
                      optStyle = 'bg-rose-950/40 border-rose-500/50 text-rose-200';
                    }

                    return (
                      <div
                        key={opt.key}
                        className={`p-3.5 rounded-xl border text-xs md:text-sm flex items-start justify-between gap-3 ${optStyle}`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="font-bold w-6 h-6 rounded-md bg-slate-800 flex items-center justify-center shrink-0 text-slate-200">
                            {opt.key}
                          </span>
                          {opt.figure ? (
                            <div className="flex items-center gap-3">
                              <FiguralCellSvg cell={opt.figure} size={68} />
                              <span className="leading-relaxed">{opt.text}</span>
                            </div>
                          ) : (
                            <span className="pt-0.5 leading-relaxed">{opt.text}</span>
                          )}
                        </div>

                        <div className="shrink-0 flex items-center gap-2 pt-0.5">
                          {isTKP && (
                            <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-bold ${
                              opt.score === 5 ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-amber-300'
                            }`}>
                              {opt.score} Poin
                            </span>
                          )}
                          {isTheCorrectKey && (
                            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[11px] font-bold">
                              Kunci Jawaban
                            </span>
                          )}
                          {isUserSelected && (
                            <span className="px-2 py-0.5 rounded bg-blue-600 text-white text-[11px] font-semibold">
                              Pilihan Anda
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Komponen Visual Explanation & Animasi / Diagram */}
                <VisualExplanation
                  category={activeQuestion.category}
                  subCategory={activeQuestion.subCategory}
                  questionNumber={activeQuestion.number}
                  correctAnswer={activeQuestion.correctAnswer}
                  explanationText={activeQuestion.explanation || 'Pembahasan resmi sesuai kisi-kisi KepmenPANRB No. 674 Tahun 2026.'}
                />

                {/* Tombol Navigasi Sebelumnya / Selanjutnya */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                  <button
                    onClick={() => {
                      if (currentQIndexInTab > 0) {
                        setSelectedQuestionNumber(currentCategoryQuestions[currentQIndexInTab - 1].number);
                      }
                    }}
                    disabled={currentQIndexInTab === 0}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-slate-200 text-xs md:text-sm font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Soal Sebelumnya
                  </button>

                  <span className="text-xs text-slate-400">
                    Soal {currentQIndexInTab + 1} dari {currentCategoryQuestions.length} ({activeTab})
                  </span>

                  <button
                    onClick={() => {
                      if (currentQIndexInTab < currentCategoryQuestions.length - 1) {
                        setSelectedQuestionNumber(currentCategoryQuestions[currentQIndexInTab + 1].number);
                      }
                    }}
                    disabled={currentQIndexInTab === currentCategoryQuestions.length - 1}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-30 text-white text-xs md:text-sm font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer"
                  >
                    Soal Berikutnya <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })()}
        </section>
      </div>
    </div>
  );
}
