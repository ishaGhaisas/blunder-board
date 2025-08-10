export default function LoadingSpinner({ message = 'Loading...' }: { message?: string }) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-amber-50 to-amber-100 flex items-center justify-center">
        <div className="text-center">
          <div className="relative mb-6">
            <div className="text-4xl animate-bounce">♟️</div>
            <div className="absolute inset-0 text-4xl animate-pulse opacity-50">♟️</div>
          </div>
          <div className="text-lg text-gray-600 mb-4">{message}</div>
          <div className="flex justify-center space-x-1">
            <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-amber-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    );
  }