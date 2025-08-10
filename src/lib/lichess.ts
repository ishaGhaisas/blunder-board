import { ChessGame, LichessApiResponse, ApiError } from "./types";

const LICHESS_API_BASE = 'https://lichess.org/api';

function parseNdjson(text: string): any[] {
    return text.split('\n')
        .filter(line => line.trim().length > 0)
        .map(line => JSON.parse(line));
}

export async function fetchUserGames(username: string, maxGames: number = 50): Promise<LichessApiResponse> {

    // todo
    const url = `${LICHESS_API_BASE}/games/user/${encodeURIComponent(username)}?max=${maxGames}&pgnInJson=true&opening=true&evals=false&analysis=false&clocks=false&moves=false`;
    try {
        const res = await fetch(url, {
            headers: { Accept: 'application/x-ndjson' },
            cache: 'no-store'
        });
        if (!res.ok) {
            const error: ApiError = {
                message:
                    res.status === 404
                        ? `User '${username}' not found on Lichess`
                        : res.status === 429
                            ? 'Rate limit exceeded. Try again later.'
                            : `Lichess error: ${res.status}`,
                status: res.status,
                username
            };
            throw error
        }
        const text = await res.text();
        const rows = parseNdjson(text);

        const games: ChessGame[] = rows.map((g: any) => {
            const whiteUser = g.players?.white?.user?.name ?? (g.players?.white?.userId ?? 'Anonymous');
            const blackUser = g.players?.black?.user?.name ?? (g.players?.black?.userId ?? 'Anonymous');

            const winner =
                g.winner === 'white' || g.winner === 'black' ? (g.winner as 'white' | 'black') : 'draw';

            return {
                id: g.id,
                white: { username: whiteUser, rating: g.players?.white?.rating ?? 0 },
                black: { username: blackUser, rating: g.players?.black?.rating ?? 0 },
                winner,
                opening: { name: g.opening?.name ?? 'Unknown', eco: g.opening?.eco ?? '' },
                pgn: g.pgn ?? '',
                timestamp: typeof g.createdAt === 'number' ? g.createdAt : Date.parse(g.createdAt),
                timeControl: g.speed ?? 'unknown',
                variant: g.variant ?? 'standard',
            };
        });
        return {
            games,
            totalGames: games.length,
            hasMore: games.length === maxGames,
        };
    } catch (e: any) {
        if (e?.message && e?.status) throw e as ApiError;
        const err: ApiError = {
            message: e?.message ?? 'Failed to fetch games',
            username,
        };
        throw err;
    }
}

// Lightweight username check via Lichess user API
export async function validateUsername(username: string): Promise<boolean> {
    const res = await fetch(`https://lichess.org/api/user/${encodeURIComponent(username)}`, {
      cache: 'no-store',
    });
    return res.ok; // true if 200; false for 404 and others
  }
  
  // Normalize the username for consistent comparisons
  export function formatUsername(username: string): string {
    return username.trim().toLowerCase();
  }