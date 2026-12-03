import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';
import { buildRankedLeaderboard } from '@/lib/leaderboard';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const session = await getSession();
    const { searchParams } = new URL(request.url);
    const requestedPackageId = searchParams.get('packageId');
    const filter = searchParams.get('filter') === 'passed' ? 'passed' : 'all';
    const rawLimit = parseInt(searchParams.get('limit') || '50', 10);
    const limit = Number.isNaN(rawLimit) ? 50 : Math.min(Math.max(rawLimit, 1), 100);

    const packages = await prisma.examPackage.findMany({
      orderBy: { createdAt: 'asc' },
      select: {
        id: true,
        title: true,
        duration: true,
      },
    });

    const activePackage =
      packages.find((p) => p.id === requestedPackageId) || packages[0] || null;

    if (!activePackage) {
      return NextResponse.json({
        packages: [],
        activePackage: null,
        leaderboard: [],
        currentUserRank: null,
        stats: {
          totalParticipants: 0,
          passedCount: 0,
          passRate: 0,
          averageScore: 0,
          highestScore: 0,
        },
        authenticated: !!session,
      });
    }

    // Hanya ambil field aman (name saja, TIDAK email / passwordHash)
    const completedAttempts = await prisma.examAttempt.findMany({
      where: {
        packageId: activePackage.id,
        status: 'COMPLETED',
      },
      select: {
        id: true,
        userId: true,
        packageId: true,
        scoreTWK: true,
        scoreTIU: true,
        scoreTKP: true,
        totalScore: true,
        passedTWK: true,
        passedTIU: true,
        passedTKP: true,
        isPassed: true,
        startedAt: true,
        finishedAt: true,
        user: {
          select: {
            name: true,
          },
        },
      },
    });

    const fullRanked = buildRankedLeaderboard(
      completedAttempts.map((a) => ({
        id: a.id,
        userId: a.userId,
        userName: a.user.name,
        packageId: a.packageId,
        scoreTWK: a.scoreTWK,
        scoreTIU: a.scoreTIU,
        scoreTKP: a.scoreTKP,
        totalScore: a.totalScore,
        passedTWK: a.passedTWK,
        passedTIU: a.passedTIU,
        passedTKP: a.passedTKP,
        isPassed: a.isPassed,
        startedAt: a.startedAt,
        finishedAt: a.finishedAt,
      })),
      session?.userId
    );

    // Statistik keseluruhan pada paket ini (dari peserta unik)
    const totalParticipants = fullRanked.length;
    const passedCount = fullRanked.filter((e) => e.isPassed).length;
    const passRate =
      totalParticipants > 0 ? Math.round((passedCount / totalParticipants) * 100) : 0;
    const averageScore =
      totalParticipants > 0
        ? Math.round(
            fullRanked.reduce((sum, e) => sum + e.totalScore, 0) / totalParticipants
          )
        : 0;
    const highestScore = totalParticipants > 0 ? fullRanked[0].totalScore : 0;

    // Posisi user saat ini pada ranking penuh (sebelum limit)
    const currentUserEntry = session?.userId
      ? fullRanked.find((e) => e.userId === session.userId) || null
      : null;

    let currentUserRank: {
      entry: typeof currentUserEntry;
      pointsToNextRank: number | null;
      pointsToTop3: number | null;
    } | null = null;

    if (currentUserEntry) {
      const aboveEntry =
        currentUserEntry.rank > 1 ? fullRanked[currentUserEntry.rank - 2] : null;
      const thirdEntry = fullRanked.length >= 3 ? fullRanked[2] : null;

      currentUserRank = {
        entry: currentUserEntry,
        pointsToNextRank: aboveEntry
          ? Math.max(0, aboveEntry.totalScore - currentUserEntry.totalScore)
          : null,
        pointsToTop3:
          thirdEntry && currentUserEntry.rank > 3
            ? Math.max(0, thirdEntry.totalScore - currentUserEntry.totalScore)
            : null,
      };
    }

    const filtered =
      filter === 'passed' ? fullRanked.filter((e) => e.isPassed) : fullRanked;

    return NextResponse.json({
      packages,
      activePackage,
      filter,
      leaderboard: filtered.slice(0, limit),
      totalFiltered: filtered.length,
      currentUserRank,
      stats: {
        totalParticipants,
        passedCount,
        passRate,
        averageScore,
        highestScore,
      },
      authenticated: !!session,
    });
  } catch (error) {
    console.error('Leaderboard API error:', error);
    return NextResponse.json(
      { error: 'Gagal memuat data leaderboard' },
      { status: 500 }
    );
  }
}
