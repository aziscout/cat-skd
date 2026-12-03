import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await getSession();
    const packages = await prisma.examPackage.findMany({
      include: {
        _count: {
          select: { questions: true },
        },
      },
    });

    let attempts: any[] = [];
    if (session?.userId) {
      attempts = await prisma.examAttempt.findMany({
        where: { userId: session.userId },
        orderBy: { startedAt: 'desc' },
        include: {
          package: {
            select: { title: true },
          },
        },
      });
    }

    return NextResponse.json({
      packages,
      attempts,
    });
  } catch (error) {
    console.error('Fetch packages error:', error);
    return NextResponse.json(
      { error: 'Gagal memuat paket tes CPNS' },
      { status: 500 }
    );
  }
}
