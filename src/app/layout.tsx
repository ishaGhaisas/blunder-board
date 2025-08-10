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
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">♟️</text></svg>',
    shortcut: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">♟️</text></svg>',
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
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="shortcut icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}