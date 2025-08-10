export type GameWinner = 'white' | 'black' | 'draw';

export type PlayerSide = {
  username: string;
  rating: number;
};

export type OpeningInfo = {
  name: string;
  eco: string;
};

export type ChessGame = {
  id: string;
  white: PlayerSide;
  black: PlayerSide;
  winner: GameWinner;
  opening: OpeningInfo;
  pgn: string;
  timestamp: number;
  timeControl: string;
  variant: string;
};

export type TopOpening = {
  name: string;
  count: number;
  winRate: number;
};

export type ColorBreakdown = {
  wins: number;
  losses: number;
  draws: number;
  games: number;
};

export type PlayerStats = {
  username: string;
  totalGames: number;
  wins: number;
  losses: number;
  draws: number;
  winRate: number;
  averageRating: number;
  topOpenings: TopOpening[];
  ratingByColor: {
    white: ColorBreakdown;
    black: ColorBreakdown;
  };
  ratingHistory: Array<{ date: string; rating: number }>;
  recentGames: ChessGame[];
};

export type LichessApiResponse = {
  games: ChessGame[];
  totalGames: number;
  hasMore: boolean;
};

export type ApiError = {
  message: string;
  status?: number;
  username?: string;
};

export type AnalysisResult = {
  success: boolean;
  data?: PlayerStats;
  error?: ApiError;
};