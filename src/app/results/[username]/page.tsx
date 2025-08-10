'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import WinLossChart from '@/components/charts/WinLossChart';
import OpeningsChart from '@/components/charts/OpeningsChart';
import RatingChart from '@/components/charts/RatingChart';
import ErrorMessage from '@/components/ui/ErrorMessage';
import LoadingSpinner from '@/components/ui/LoadingSpinner';
import Footer from '@/components/layout/Footer';

type PlayerStats = {
  username: string;
  totalGames: number;
  wins: number;
  losses: number;
  draws: number;
  winRate: number;
  averageRating: number;
  topOpenings: Array<{ name: string; count: number; winRate: number }>;
  ratingByColor: {
    white: { wins: number; losses: number; draws: number; games: number };
    black: { wins: number; losses: number; draws: number; games: number };
  };
  ratingHistory: Array<{ date: string; rating: number }>;
};

export default function ResultsPage() {
  const params = useParams();
  const router = useRouter();
  const username = params.username as string;
  
  const [stats, setStats] = useState<PlayerStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchStats = async () => {
    try {
      const response = await fetch(`/api/stats/${encodeURIComponent(username)}?max=50`);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch stats');
      }
      
      setStats(data.stats);
      
      // Show cache status in console for debugging
      if (data.cached) {
        console.log('📦 Data served from cache');
      } else {
        console.log(' Fresh data fetched from Lichess');
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (username) {
      fetchStats();
    }
  }, [username]);

  if (loading) {
    return <LoadingSpinner message={`Analyzing games for ${username}...`} />;
  }

  if (error) {
    return (
      <ErrorMessage 
        error={error} 
        username={username}
        onRetry={() => {
          setLoading(true);
          setError('');
          fetchStats();
        }}
      />
    );
  }

  if (!stats) return null;

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 p-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <Link href="/" className="text-amber-600 hover:text-amber-700 mb-4 inline-block">
              ← Back to Search
            </Link>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              ♟️ {stats.username}
            </h1>
            <p className="text-gray-600">
              Analysis of {stats.totalGames} recent games
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-2xl font-bold text-green-600">{stats.wins}</div>
              <div className="text-gray-600">Wins</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-2xl font-bold text-red-600">{stats.losses}</div>
              <div className="text-gray-600">Losses</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-2xl font-bold text-gray-600">{stats.draws}</div>
              <div className="text-gray-600">Draws</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-2xl font-bold text-amber-600">{stats.winRate}%</div>
              <div className="text-gray-600">Win Rate</div>
            </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <WinLossChart wins={stats.wins} losses={stats.losses} draws={stats.draws} />
            <OpeningsChart openings={stats.topOpenings} />
          </div>

          {/* Rating Chart - Full Width */}
          {stats.ratingHistory.length > 1 && (
            <div className="mb-8">
              <RatingChart ratingHistory={stats.ratingHistory} />
            </div>
          )}

          {/* Top Openings Table */}
          <div className="bg-white rounded-lg p-6 shadow-sm mb-8">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Top Openings</h2>
            <div className="space-y-3">
              {stats.topOpenings.map((opening, index) => (
                <div key={opening.name} className="flex justify-between items-center">
                  <div className="flex items-center">
                    <span className="text-amber-600 font-bold mr-3">#{index + 1}</span>
                    <span className="text-gray-800">{opening.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">{opening.count} games</div>
                    <div className="text-sm font-medium text-green-600">{opening.winRate.toFixed(1)}% win rate</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Color Performance */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-4">White Performance</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Games:</span>
                  <span className="font-medium">{stats.ratingByColor.white.games}</span>
                </div>
                <div className="flex justify-between">
                  <span>Wins:</span>
                  <span className="font-medium text-green-600">{stats.ratingByColor.white.wins}</span>
                </div>
                <div className="flex justify-between">
                  <span>Losses:</span>
                  <span className="font-medium text-red-600">{stats.ratingByColor.white.losses}</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Black Performance</h2>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Games:</span>
                  <span className="font-medium">{stats.ratingByColor.black.games}</span>
                </div>
                <div className="flex justify-between">
                  <span>Wins:</span>
                  <span className="font-medium text-green-600">{stats.ratingByColor.black.wins}</span>
                </div>
                <div className="flex justify-between">
                  <span>Losses:</span>
                  <span className="font-medium text-red-600">{stats.ratingByColor.black.losses}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}