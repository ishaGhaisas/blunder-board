import { NextResponse } from 'next/server';
import { fetchUserGames } from '@/lib/lichess';
import { analyzePlayerGames } from '@/lib/chess-utils';
import { cache, CACHE_KEYS } from '@/utils/cache';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const { searchParams } = new URL(req.url);
  const maxParam = Number(searchParams.get('max'));
  const max = Number.isFinite(maxParam) ? Math.max(1, Math.min(100, maxParam)) : 30;

  // Await the params
  const { username } = await params;

  // Check cache first
  const cacheKey = CACHE_KEYS.stats(username, max);
  const cachedStats = cache.get(cacheKey);
  
  if (cachedStats) {
    return NextResponse.json({ stats: cachedStats, cached: true }, { status: 200 });
  }

  try {
    // Fetch games
    const { games } = await fetchUserGames(username, max);
    
    // Analyze games
    const stats = analyzePlayerGames(games, username);
    
    // Cache the results for 30 minutes
    cache.set(cacheKey, stats, 30);
    
    return NextResponse.json({ stats, cached: false }, { status: 200 });
  } catch (e: any) {
    return NextResponse.json(
      { message: e?.message ?? 'Failed to analyze games', username },
      { status: e?.status ?? 500 }
    );
  }
}