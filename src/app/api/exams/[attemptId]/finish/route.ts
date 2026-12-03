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

    if (attempt.status === 'COMPLETED') {
      return NextResponse.json({
        success: true,
        message: 'Ujian ini sudah selesai sebelumnya',
        attemptId: attempt.id,
      });
    }

    // Ambil seluruh soal untuk menghitung skor akurat
    const questions = await prisma.question.findMany({
      where: { packageId: attempt.packageId },
    });

    const userAnswersMap = new Map<string, string>();
    attempt.answers.forEach((ans) => {
      if (ans.selectedAnswer) {
        userAnswersMap.set(ans.questionId, ans.selectedAnswer);
      }
    });

    let scoreTWK = 0;
    let scoreTIU = 0;
    let scoreTKP = 0;

    let correctTWK = 0;
    let wrongTWK = 0;
    let correctTIU = 0;
    let wrongTIU = 0;

    // Kelompokkan questionId berdasarkan scoreGained (0..5) agar update DB maksimal 6 query paralel
    // (menghindari 110 round-trip berurutan yang berisiko timeout 10 detik di Vercel Hobby)
    const questionIdsByScore = new Map<number, string[]>();

    for (const q of questions) {
      const userChoice = userAnswersMap.get(q.id);
      const optionsParsed = JSON.parse(q.options) as {
        key: string;
        text: string;
        score: number;
      }[];

      let scoreGained = 0;

      if (q.category === 'TKP') {
        // Skala 1-5 poin jika menjawab, 0 jika tidak menjawab
        if (userChoice) {
          const matchedOpt = optionsParsed.find((opt) => opt.key === userChoice);
          scoreGained = matchedOpt ? matchedOpt.score : 0;
        } else {
          scoreGained = 0;
        }
        scoreTKP += scoreGained;
      } else {
        // TWK atau TIU: Benar 5, Salah/Kosong 0
        const isCorrect = userChoice && userChoice === q.correctAnswer;
        if (isCorrect) {
          scoreGained = 5;
          if (q.category === 'TWK') correctTWK++;
          if (q.category === 'TIU') correctTIU++;
        } else {
          scoreGained = 0;
          if (userChoice) {
            if (q.category === 'TWK') wrongTWK++;
            if (q.category === 'TIU') wrongTIU++;
          }
        }

        if (q.category === 'TWK') scoreTWK += scoreGained;
        if (q.category === 'TIU') scoreTIU += scoreGained;
      }

      if (userChoice) {
        const list = questionIdsByScore.get(scoreGained) || [];
        list.push(q.id);
        questionIdsByScore.set(scoreGained, list);
      }
    }

    // Eksekusi update skor jawaban secara batch paralel (maksimal 6 query untuk 110 soal)
    if (questionIdsByScore.size > 0) {
      await Promise.all(
        Array.from(questionIdsByScore.entries()).map(([scoreGained, qIds]) =>
          prisma.userAnswer.updateMany({
            where: {
              attemptId,
              questionId: { in: qIds },
            },
            data: { scoreGained },
          })
        )
      );
    }

    const totalScore = scoreTWK + scoreTIU + scoreTKP;

    // Passing grade resmi PermenpanRB:
    // TWK >= 65, TIU >= 80, TKP >= 166
    const passedTWK = scoreTWK >= 65;
    const passedTIU = scoreTIU >= 80;
    const passedTKP = scoreTKP >= 166;
    const isPassed = passedTWK && passedTIU && passedTKP;

    const finishedAttempt = await prisma.examAttempt.update({
      where: { id: attemptId },
      data: {
        finishedAt: new Date(),
        status: 'COMPLETED',
        scoreTWK,
        scoreTIU,
        scoreTKP,
        totalScore,
        correctTWK,
        wrongTWK,
        correctTIU,
        wrongTIU,
        passedTWK,
        passedTIU,
        passedTKP,
        isPassed,
      },
    });

    return NextResponse.json({
      success: true,
      attempt: finishedAttempt,
    });
  } catch (error) {
    console.error('Finish exam error:', error);
    return NextResponse.json({ error: 'Gagal menyelesaikan ujian' }, { status: 500 });
  }
}

