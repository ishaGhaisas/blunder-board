'use client';

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title
);

type WinLossChartProps = {
  wins: number;
  losses: number;
  draws: number;
};

export default function WinLossChart({ wins, losses, draws }: WinLossChartProps) {
  const data = {
    labels: ['Wins', 'Losses', 'Draws'],
    datasets: [
      {
        data: [wins, losses, draws],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)', // Green for wins
          'rgba(239, 68, 68, 0.8)', // Red for losses
          'rgba(107, 114, 128, 0.8)', // Gray for draws
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(239, 68, 68, 1)',
          'rgba(107, 114, 128, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      title: {
        display: true,
        text: 'Game Results',
        font: {
          size: 16,
          weight: 'bold' as const,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <Pie data={data} options={options} />
    </div>
  );
}