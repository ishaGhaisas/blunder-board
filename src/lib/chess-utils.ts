import type {
    ChessGame,
    PlayerStats,
    TopOpening,
    ColorBreakdown,
  } from './types';
  
  function normalizeUsername(username: string): string {
    return username.trim().toLowerCase();
  }
  
  export function analyzePlayerGames(games: ChessGame[], username: string): PlayerStats {
    const target = normalizeUsername(username);
  
    const playerGames = games.filter(
      (g) =>
        normalizeUsername(g.white.username) === target ||
        normalizeUsername(g.black.username) === target
    );
  
    // Initialize aggregates
    let wins = 0;
    let losses = 0;
    let draws = 0;
  
    const colorInit = (): ColorBreakdown => ({
      wins: 0,
      losses: 0,
      draws: 0,
      games: 0,
    });
  
    const ratingHistory: Array<{ date: string; rating: number }> = [];
    const colorStats: { white: ColorBreakdown; black: ColorBreakdown } = {
      white: colorInit(),
      black: colorInit(),
    };
    const openingCounts: Record<string, { count: number; wins: number }> = {};
  
    for (const game of playerGames) {
      const isWhite = normalizeUsername(game.white.username) === target;
      const playerRating = isWhite ? game.white.rating : game.black.rating;
  
      // Rating history (skip unrated entries)
      if (playerRating && playerRating > 0) {
        ratingHistory.push({
          date: new Date(game.timestamp).toISOString().slice(0, 10),
          rating: playerRating,
        });
      }
  
      // Opening stats
      const openingName = game.opening?.name ?? 'Unknown';
      if (!openingCounts[openingName]) {
        openingCounts[openingName] = { count: 0, wins: 0 };
      }
      openingCounts[openingName].count += 1;
  
      // Result
      let result: 'win' | 'loss' | 'draw';
      if (game.winner === 'draw') {
        result = 'draw';
        draws += 1;
      } else if ((game.winner === 'white' && isWhite) || (game.winner === 'black' && !isWhite)) {
        result = 'win';
        wins += 1;
        openingCounts[openingName].wins += 1;
      } else {
        result = 'loss';
        losses += 1;
      }
  
      // Color breakdown
      const bucket = isWhite ? colorStats.white : colorStats.black;
      bucket.games += 1;
      if (result === 'win') bucket.wins += 1;
      else if (result === 'loss') bucket.losses += 1;
      else bucket.draws += 1;
    }
  
    // Top openings (by frequency)
    const topOpenings: TopOpening[] = Object.entries(openingCounts)
      .map(([name, v]) => ({
        name,
        count: v.count,
        winRate: v.count > 0 ? (v.wins / v.count) * 100 : 0,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 3);
  
    // Averages and rates
    const totalGames = wins + losses + draws;
    const averageRating =
      ratingHistory.length > 0
        ? Math.round(ratingHistory.reduce((sum, r) => sum + r.rating, 0) / ratingHistory.length)
        : 0;
    const winRate = totalGames > 0 ? parseFloat(((wins / totalGames) * 100).toFixed(1)) : 0;
  
    // Sort rating history by date ascending
    ratingHistory.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  
    // Recent games: latest 10 by timestamp
    const recentGames = [...playerGames]
      .sort((a, b) => b.timestamp - a.timestamp)
      .slice(0, 10);
  
    return {
      username,
      totalGames,
      wins,
      losses,
      draws,
      winRate,
      averageRating,
      topOpenings,
      ratingByColor: colorStats,
      ratingHistory,
      recentGames,
    };
  }