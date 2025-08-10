import { NextResponse } from 'next/server';
import { fetchUserGames } from '@/lib/lichess';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const { searchParams } = new URL(req.url);
  const maxParam = Number(searchParams.get('max'));
  const max = Number.isFinite(maxParam) ? Math.max(1, Math.min(100, maxParam)) : 30;

  // Await the params
  const { username } = await params;

  try {
    const data = await fetchUserGames(username, max);
    return NextResponse.json(data, { status: 200 });
  } catch (e: any) {
    return NextResponse.json(
      { message: e?.message ?? 'Failed to fetch games', username },
      { status: e?.status ?? 500 }
    );
  }
}