import { NextResponse } from 'next/server';
import { getSession, deleteSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ authenticated: false, user: null });
  }
  return NextResponse.json({
    authenticated: true,
    user: {
      id: session.userId,
      name: session.name,
      email: session.email,
    },
  });
}

export async function POST() {
  await deleteSession();
  return NextResponse.json({ success: true, message: 'Logged out' });
}
