'use client';

import { useEffect, useState, use } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { 
  Clock, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  AlertCircle, 
  Send, 
  HelpCircle,
  Shield,
  Bookmark
} from 'lucide-react';
import { FiguralCellSvg, FiguralQuestionDisplay } from '@/components/FiguralRenderer';
import type { FiguralCell, FiguralQuestionData } from '@/lib/questions/types';

interface QuestionOption {
  key: string;
  text: string;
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
}

interface UserAnswerState {
  [questionId: string]: {
    selectedAnswer?: string;
    isDoubtful: boolean;
  };
}

export default function ExamPage({ params }: { params: Promise<{ attemptId: string }> }) {
  const { attemptId } = use(params);
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswerState>({});
  const [timeLeft, setTimeLeft] = useState<number>(100 * 60); // default 100 menit dalam detik
  const [isFinishing, setIsFinishing] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  useEffect(() => {
    fetchExam();
  }, [attemptId]);

  const fetchExam = async () => {
    try {
      const res = await fetch(`/api/exams/${attemptId}`);
      if (!res.ok) {
        router.push('/dashboard');
        return;
      }
      const data = await res.json();

      if (data.attempt.status === 'COMPLETED') {
        router.push(`/exam/${attemptId}/result`);
        return;
      }

      setQuestions(data.questions || []);

      // Rekonstruksi state jawaban sebelumnya
      const ansMap: UserAnswerState = {};
      data.attempt.answers.forEach((ans: any) => {
        ansMap[ans.questionId] = {
          selectedAnswer: ans.selectedAnswer || undefined,
          isDoubtful: ans.isDoubtful || false,
        };
      });
      setAnswers(ansMap);

      // Hitung sisa waktu dari startedAt
      const started = new Date(data.attempt.startedAt).getTime();
      const durationMs = data.attempt.package.duration * 60 * 1000;
      const elapsedMs = Date.now() - started;
      const remainingSeconds = Math.max(0, Math.floor((durationMs - elapsedMs) / 1000));
      setTimeLeft(remainingSeconds);

      if (remainingSeconds <= 0) {
        handleFinishExam(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Timer countdown
  useEffect(() => {
    if (loading || isFinishing) return;

    if (timeLeft <= 0) {
      handleFinishExam(true);
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleFinishExam(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeLeft, loading, isFinishing]);

  const handleSelectAnswer = async (questionId: string, optionKey: string) => {
    const current = answers[questionId] || { isDoubtful: false };
    const newAnswer = { ...current, selectedAnswer: optionKey };
    setAnswers((prev) => ({ ...prev, [questionId]: newAnswer }));

    try {
      await fetch(`/api/exams/${attemptId}/answer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId,
          selectedAnswer: optionKey,
          isDoubtful: current.isDoubtful,
        }),
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggleDoubtful = async (questionId: string) => {
    const current = answers[questionId] || { isDoubtful: false };
    const newDoubtful = !current.isDoubtful;
    setAnswers((prev) => ({
      ...prev,
      [questionId]: { ...current, isDoubtful: newDoubtful },
    }));

    try {
      await fetch(`/api/exams/${attemptId}/answer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId,
          selectedAnswer: current.selectedAnswer,
          isDoubtful: newDoubtful,
        }),
      });
    } catch (e) {
      console.error(e);
    }
  };

  const handleFinishExam = async (forced = false) => {
    if (isFinishing) return;
    setIsFinishing(true);

    try {
      const res = await fetch(`/api/exams/${attemptId}/finish`, {
        method: 'POST',
      });
      if (res.ok) {
        router.push(`/exam/${attemptId}/result`);
      } else {
        alert('Gagal menyelesaikan ujian. Silakan coba kembali.');
        setIsFinishing(false);
      }
    } catch (err) {
      console.error(err);
      setIsFinishing(false);
    }
  };

  const formatTimer = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-slate-400">Menyiapkan Lembar Kerja CAT BKN...</p>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const currentAnswerState = currentQ ? answers[currentQ.id] : undefined;

  // Hitung statistik jawaban saat ini
  let answeredCount = 0;
  let doubtfulCount = 0;
  Object.values(answers).forEach((a) => {
    if (a.selectedAnswer) answeredCount++;
    if (a.isDoubtful) doubtfulCount++;
  });
  const unansweredCount = questions.length - answeredCount;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col select-none">
      {/* Top CAT Header */}
      <header className="bg-slate-900 border-b border-slate-800 px-4 py-3 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-600 text-white rounded-lg font-bold text-xs tracking-wider">
              CAT BKN
            </div>
            <div>
              <h1 className="text-sm md:text-base font-bold text-white leading-tight">
                Simulasi Ujian Seleksi Kompetensi Dasar (SKD)
              </h1>
              <p className="text-xs text-slate-400 hidden sm:block">
                Pengerjaan Soal Mandiri Berbasis Komputer
              </p>
            </div>
          </div>

          {/* Sisa Waktu */}
          <div className="flex items-center gap-4">
            <div className={`px-4 py-2 rounded-xl border flex items-center gap-2 font-mono text-base md:text-lg font-bold ${
              timeLeft < 300 
                ? 'bg-red-500/20 border-red-500/50 text-red-400 animate-pulse' 
                : 'bg-slate-800 border-slate-700 text-amber-300'
            }`}>
              <Clock className="w-4 h-4 md:w-5 md:h-5" />
              <span>{formatTimer(timeLeft)}</span>
            </div>

            <button
              onClick={() => setShowConfirmModal(true)}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-500 text-white text-xs md:text-sm font-semibold rounded-lg shadow-md transition cursor-pointer flex items-center gap-1.5"
            >
              <Send className="w-4 h-4" />
              Selesai Ujian
            </button>
          </div>
        </div>
      </header>

      {/* Main Examination View */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Question & Options (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col justify-between bg-slate-900/70 border border-slate-800 rounded-2xl p-6 shadow-xl">
          {currentQ && (
            <div>
              {/* Question Header Category & Number */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
                <div className="flex items-center gap-2.5">
                  <span className="text-sm font-bold text-slate-400">
                    SOAL NOMOR
                  </span>
                  <span className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-base">
                    {currentQ.number}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    currentQ.category === 'TWK' 
                      ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                      : currentQ.category === 'TIU'
                      ? 'bg-teal-500/20 text-teal-400 border border-teal-500/30'
                      : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}>
                    {currentQ.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    {currentQ.category === 'TKP' ? '(Skala Poin 1-5)' : '(Benar: 5, Salah: 0)'}
                  </span>
                </div>
              </div>

              {/* Soal Text */}
              <div className="text-base md:text-lg leading-relaxed text-slate-100 font-medium mb-6 whitespace-pre-line">
                {currentQ.text}
              </div>

              {/* Diagram Figural (Khusus TIU Figural) */}
              {currentQ.figureData && (
                <FiguralQuestionDisplay data={currentQ.figureData} />
              )}

              {/* Pilihan Jawaban */}
              <div className={currentQ.options.some((o) => o.figure) ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-3'}>
                {currentQ.options.map((opt) => {
                  const isSelected = currentAnswerState?.selectedAnswer === opt.key;
                  return (
                    <button
                      key={opt.key}
                      onClick={() => handleSelectAnswer(currentQ.id, opt.key)}
                      className={`w-full text-left p-4 rounded-xl border transition flex items-start gap-4 cursor-pointer ${
                        isSelected
                          ? 'bg-blue-600/20 border-blue-500 text-white shadow-md shadow-blue-500/10'
                          : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-700 text-slate-300'
                      }`}>
                        {opt.key}
                      </div>
                      {opt.figure ? (
                        <div className="flex items-center gap-3 flex-1">
                          <FiguralCellSvg cell={opt.figure} size={74} />
                          <span className="text-xs md:text-sm leading-snug text-slate-300">
                            {opt.text}
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm md:text-base leading-relaxed pt-0.5">
                          {opt.text}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Action Bar: Prev, Ragu-Ragu, Next */}
          <div className="mt-8 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
              disabled={currentIndex === 0}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 text-sm font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Soal Sebelumnya
            </button>

            {currentQ && (
              <button
                onClick={() => handleToggleDoubtful(currentQ.id)}
                className={`px-4 py-2.5 rounded-lg text-sm font-semibold flex items-center gap-2 border transition cursor-pointer ${
                  currentAnswerState?.isDoubtful
                    ? 'bg-amber-500/30 border-amber-500 text-amber-300'
                    : 'bg-slate-800/80 border-slate-700 hover:border-amber-500/50 text-amber-400'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                {currentAnswerState?.isDoubtful ? 'Batal Ragu-Ragu' : 'Tandai Ragu-Ragu'}
              </button>
            )}

            <button
              onClick={() => setCurrentIndex((prev) => Math.min(questions.length - 1, prev + 1))}
              disabled={currentIndex === questions.length - 1}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-sm font-semibold rounded-lg flex items-center gap-1.5 transition cursor-pointer"
            >
              Soal Berikutnya <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Number Grid & Status (4 Cols) */}
        <div className="lg:col-span-4 bg-slate-900/70 border border-slate-800 rounded-2xl p-5 flex flex-col justify-between shadow-xl">
          <div>
            <h3 className="font-bold text-white text-sm mb-4">Navigasi Nomor Soal CAT</h3>

            {/* Status Legend */}
            <div className="grid grid-cols-3 gap-2 mb-4 text-[11px] text-slate-400 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-emerald-600 inline-block" />
                <span>Dijawab ({answeredCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-amber-500 inline-block" />
                <span>Ragu ({doubtfulCount})</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-slate-800 border border-slate-700 inline-block" />
                <span>Kosong ({unansweredCount})</span>
              </div>
            </div>

            {/* Quick Filter Sub-Tes */}
            <div className="flex gap-1.5 mb-4">
              <button
                onClick={() => setCurrentIndex(0)} // No 1
                className="flex-1 py-1 text-xs rounded bg-slate-800 hover:bg-slate-700 text-blue-300 border border-slate-700 text-center"
              >
                TWK (1-30)
              </button>
              <button
                onClick={() => setCurrentIndex(30)} // No 31
                className="flex-1 py-1 text-xs rounded bg-slate-800 hover:bg-slate-700 text-teal-300 border border-slate-700 text-center"
              >
                TIU (31-65)
              </button>
              <button
                onClick={() => setCurrentIndex(65)} // No 66
                className="flex-1 py-1 text-xs rounded bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 text-center"
              >
                TKP (66-110)
              </button>
            </div>

            {/* Grid Soal 1 s/d 110 */}
            <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-6 gap-2 max-h-[380px] overflow-y-auto pr-1">
              {questions.map((q, idx) => {
                const ans = answers[q.id];
                const isSelected = !!ans?.selectedAnswer;
                const isDoubt = !!ans?.isDoubtful;
                const isCurrent = idx === currentIndex;

                let colorClasses = 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700';
                if (isDoubt) {
                  colorClasses = 'bg-amber-500 text-slate-950 font-bold border-amber-400';
                } else if (isSelected) {
                  colorClasses = 'bg-emerald-600 text-white font-bold border-emerald-500';
                }

                return (
                  <button
                    key={q.id}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-9 rounded-lg text-xs flex items-center justify-center border transition relative cursor-pointer ${colorClasses} ${
                      isCurrent ? 'ring-2 ring-blue-400 ring-offset-2 ring-offset-slate-900 scale-105 z-10' : ''
                    }`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800 text-xs text-slate-400 space-y-1">
            <p>💡 Pastikan semua soal telah terjawab sebelum menekan tombol Selesai Ujian.</p>
          </div>
        </div>
      </main>

      {/* Confirmation Modal */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full space-y-4 shadow-2xl text-white">
            <div className="flex items-center gap-3 text-amber-400">
              <AlertCircle className="w-7 h-7" />
              <h3 className="text-lg font-bold">Konfirmasi Selesai Ujian</h3>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Apakah Anda yakin ingin mengakhiri sesi simulasi CAT CPNS ini sekarang?
            </p>
            <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Soal Terjawab:</span>
                <span className="font-semibold text-emerald-400">{answeredCount} dari {questions.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Soal Masih Ragu-Ragu:</span>
                <span className="font-semibold text-amber-400">{doubtfulCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Belum Terjawab:</span>
                <span className="font-semibold text-rose-400">{unansweredCount}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowConfirmModal(false)}
                disabled={isFinishing}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-sm font-semibold rounded-lg transition"
              >
                Kembali Mengerjakan
              </button>
              <button
                onClick={() => handleFinishExam(false)}
                disabled={isFinishing}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white text-sm font-semibold rounded-lg shadow-lg transition"
              >
                {isFinishing ? 'Menghitung Skor...' : 'Ya, Selesaikan Ujian'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

