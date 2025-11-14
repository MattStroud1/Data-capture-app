interface WelcomeProps {
  onStart: () => void;
}

export default function Welcome({ onStart }: WelcomeProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 text-center">
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          Design Your Perfect City
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          Help us understand your preferences to create better urban spaces.
          This takes about 8-10 minutes and feels more like a game than a survey!
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-10 text-left">
        <div className="bg-blue-50 rounded-lg p-6">
          <div className="text-3xl mb-3">🏙️</div>
          <h3 className="font-semibold text-gray-900 mb-2">Visual Choices</h3>
          <p className="text-sm text-gray-600">
            Choose between images of different streets, buildings, and spaces
          </p>
        </div>

        <div className="bg-green-50 rounded-lg p-6">
          <div className="text-3xl mb-3">🎮</div>
          <h3 className="font-semibold text-gray-900 mb-2">Mini Games</h3>
          <p className="text-sm text-gray-600">
            Make simple decisions about points and rewards
          </p>
        </div>

        <div className="bg-purple-50 rounded-lg p-6">
          <div className="text-3xl mb-3">⚡</div>
          <h3 className="font-semibold text-gray-900 mb-2">Quick & Fun</h3>
          <p className="text-sm text-gray-600">
            5 short modules with clear progress tracking
          </p>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="font-semibold text-gray-900 mb-4">What you'll do:</h3>
        <div className="flex flex-col gap-2 text-left max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">1</span>
            <span className="text-gray-700">Quick profile (2 min)</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">2</span>
            <span className="text-gray-700">Behavior mini-games (3 min)</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">3</span>
            <span className="text-gray-700">Personality images (2 min)</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">4</span>
            <span className="text-gray-700">Choose your city (3 min)</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-semibold">5</span>
            <span className="text-gray-700">Quick reflection (1 min)</span>
          </div>
        </div>
      </div>

      <button
        onClick={onStart}
        className="bg-primary hover:bg-indigo-700 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl"
      >
        Let's Begin! 🚀
      </button>

      <p className="text-xs text-gray-500 mt-6">
        Your responses are anonymous and will be used to improve urban planning
      </p>
    </div>
  );
}
