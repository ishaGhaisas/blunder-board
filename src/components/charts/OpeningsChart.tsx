'use client';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

type Opening = {
  name: string;
  count: number;
  winRate: number;
};

type OpeningsChartProps = {
  openings: Opening[];
};

export default function OpeningsChart({ openings }: OpeningsChartProps) {
  const data = {
    labels: openings.map(opening => opening.name),
    datasets: [
      {
        label: 'Games Played',
        data: openings.map(opening => opening.count),
        backgroundColor: 'rgba(245, 158, 11, 0.8)', // Amber
        borderColor: 'rgba(245, 158, 11, 1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Most Played Openings',
        font: {
          size: 16,
          weight: 'bold' as const,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Number of Games',
        },
      },
      x: {
        title: {
          display: true,
          text: 'Opening',
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <Bar data={data} options={options} />
    </div>
  );
}