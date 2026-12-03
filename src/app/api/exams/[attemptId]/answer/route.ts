import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ attemptId: string }> }
) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { attemptId } = await params;
    const { questionId, selectedAnswer, isDoubtful } = await request.json();

    const attempt = await prisma.examAttempt.findUnique({
      where: { id: attemptId },
    });

    if (!attempt || attempt.userId !== session.userId) {
      return NextResponse.json({ error: 'Ujian tidak ditemukan' }, { status: 404 });
    }

    if (attempt.status === 'COMPLETED') {
      return NextResponse.json({ error: 'Ujian sudah diselesaikan' }, { status: 400 });
    }

    // Upsert jawaban user
    const answer = await prisma.userAnswer.upsert({
      where: {
        attemptId_questionId: {
          attemptId,
          questionId,
        },
      },
      update: {
        selectedAnswer: selectedAnswer !== undefined ? selectedAnswer : undefined,
        isDoubtful: isDoubtful !== undefined ? isDoubtful : undefined,
      },
      create: {
        attemptId,
        questionId,
        selectedAnswer: selectedAnswer || null,
        isDoubtful: !!isDoubtful,
      },
    });

    return NextResponse.json({ success: true, answer });
  } catch (error) {
    console.error('Save answer error:', error);
    return NextResponse.json({ error: 'Gagal menyimpan jawaban' }, { status: 500 });
  }
}

