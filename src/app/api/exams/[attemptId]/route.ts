import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ attemptId: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { attemptId } = await params;

    const attempt = await prisma.examAttempt.findUnique({
      where: { id: attemptId },
      include: {
        package: true,
        answers: true,
      },
    });

    if (!attempt || attempt.userId !== session.userId) {
      return NextResponse.json({ error: 'Ujian tidak ditemukan' }, { status: 404 });
    }

    // Ambil semua soal untuk paket ini
    const questions = await prisma.question.findMany({
      where: { packageId: attempt.packageId },
      orderBy: { number: 'asc' },
    });

    // Sanitasi: jika status masih IN_PROGRESS, sembunyikan correctAnswer & explanation & bobot score
    const isCompleted = attempt.status === 'COMPLETED';

    const sanitizedQuestions = questions.map((q) => {
      const optionsParsed = JSON.parse(q.options);
      const figureDataParsed = q.figureData ? JSON.parse(q.figureData) : null;
      return {
        id: q.id,
        number: q.number,
        category: q.category,
        subCategory: q.subCategory,
        text: q.text,
        figureData: figureDataParsed,
        options: optionsParsed.map((opt: any) => ({
          key: opt.key,
          text: opt.text,
          ...(opt.figure ? { figure: opt.figure } : {}),
          ...(isCompleted ? { score: opt.score } : {}),
        })),
        ...(isCompleted
          ? {
              correctAnswer: q.correctAnswer,
              explanation: q.explanation,
            }
          : {}),
      };
    });

    return NextResponse.json({
      attempt,
      questions: sanitizedQuestions,
    });
  } catch (error) {
    console.error('Get exam detail error:', error);
    return NextResponse.json({ error: 'Gagal memuat data ujian' }, { status: 500 });
  }
}

