import Link from 'next/link';

type ErrorMessageProps = {
  error: string;
  username?: string;
  onRetry?: () => void;
};

export default function ErrorMessage({ error, username, onRetry }: ErrorMessageProps) {
  const getErrorMessage = (error: string) => {
    if (error.includes('not found')) {
      return {
        title: 'Player Not Found',
        message: `The username "${username}" doesn't exist on Lichess or has no public games.`,
        suggestion: 'Check the spelling or try a different username.'
      };
    }
    if (error.includes('Rate limit')) {
      return {
        title: 'Too Many Requests',
        message: 'We\'ve hit the Lichess rate limit. Please wait a moment and try again.',
        suggestion: 'Wait 30 seconds before trying again.'
      };
    }
    if (error.includes('Network')) {
      return {
        title: 'Connection Error',
        message: 'Unable to connect to Lichess. Please check your internet connection.',
        suggestion: 'Try refreshing the page or check your connection.'
      };
    }
    return {
      title: 'Something Went Wrong',
      message: error,
      suggestion: 'Please try again or contact support if the problem persists.'
    };
  };

  const errorInfo = getErrorMessage(error);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="text-4xl mb-4">♟️</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-4">{errorInfo.title}</h1>
        <p className="text-gray-600 mb-2">{errorInfo.message}</p>
        <p className="text-sm text-gray-500 mb-6">{errorInfo.suggestion}</p>
        
        <div className="space-y-3">
          {onRetry && (
            <button
              onClick={onRetry}
              className="w-full bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors"
            >
              Try Again
            </button>
          )}
          <Link 
            href="/"
            className="block w-full bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
          >
            Try Another Username
          </Link>
        </div>
      </div>
    </div>
  );
}