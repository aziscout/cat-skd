import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getSession } from '@/lib/auth';

export async function POST(request: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { error: 'Silakan login terlebih dahulu untuk memulai ujian' },
        { status: 401 }
      );
    }

    const { packageId } = await request.json();
    if (!packageId) {
      return NextResponse.json({ error: 'Package ID diperlukan' }, { status: 400 });
    }

    const examPackage = await prisma.examPackage.findUnique({
      where: { id: packageId },
    });

    if (!examPackage) {
      return NextResponse.json({ error: 'Paket tes tidak ditemukan' }, { status: 404 });
    }

    // Buat attempt baru
    const attempt = await prisma.examAttempt.create({
      data: {
        userId: session.userId,
        packageId: packageId,
        status: 'IN_PROGRESS',
      },
    });

    return NextResponse.json({
      success: true,
      attemptId: attempt.id,
    });
  } catch (error) {
    console.error('Start exam error:', error);
    return NextResponse.json({ error: 'Gagal memulai simulasi tes' }, { status: 500 });
  }
}

