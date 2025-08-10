export default function Footer() {
    return (
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="text-2xl mb-2">♟️ Blunder Board</div>
          <p className="text-gray-300 mb-4">
            Chess game analysis powered by Lichess API
          </p>
          <div className="text-sm text-gray-400">
            <p>Data provided by Lichess.org</p>
            <p className="mt-1">Built with Next.js, Chart.js, and Tailwind CSS</p>
          </div>
        </div>
      </footer>
    );
  }