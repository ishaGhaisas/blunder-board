import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Blunder Board - Chess Game Analysis',
  description: 'Analyze your Lichess chess games and get insights into your performance. View win rates, top openings, and rating progress with beautiful charts.',
  keywords: 'chess, lichess, analysis, statistics, openings, rating, blunder board',
  authors: [{ name: 'Blunder Board' }],
  openGraph: {
    title: 'Blunder Board - Chess Game Analysis',
    description: 'Analyze your Lichess chess games and get insights into your performance.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Blunder Board - Chess Game Analysis',
    description: 'Analyze your Lichess chess games and get insights into your performance.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}