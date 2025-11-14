import { SessionData } from '@/lib/types';

interface CompleteProps {
  sessionData: SessionData | null;
}

export default function Complete({ sessionData }: CompleteProps) {
  const handleDownload = () => {
    if (!sessionData) return;

    const dataStr = JSON.stringify(sessionData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `profile_${sessionData.userId}.json`;
    link.click();
  };

  const completionTime = sessionData
    ? Math.round((Date.now() - sessionData.startTime) / 1000)
    : 0;
  const minutes = Math.floor(completionTime / 60);
  const seconds = completionTime % 60;

  return (
    <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 text-center">
      <div className="mb-8">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          All Done!
        </h1>
        <p className="text-lg text-gray-600 max-w-xl mx-auto">
          Thank you for helping us understand how to create better cities.
          Your insights are valuable!
        </p>
      </div>

      <div className="bg-blue-50 rounded-lg p-6 mb-8 max-w-md mx-auto">
        <h3 className="font-semibold text-gray-900 mb-4">Your Session</h3>
        <div className="space-y-2 text-sm text-left">
          <div className="flex justify-between">
            <span className="text-gray-600">Time taken:</span>
            <span className="font-medium">{minutes}m {seconds}s</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Session ID:</span>
            <span className="font-medium font-mono text-xs">{sessionData?.sessionId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Modules completed:</span>
            <span className="font-medium">5/5 ✓</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <button
          onClick={handleDownload}
          className="bg-primary hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors shadow-md hover:shadow-lg"
        >
          Download Your Profile 📥
        </button>

        <p className="text-sm text-gray-500">
          Your data has been saved and will be used to improve urban design
        </p>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-4">What happens next?</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="bg-gray-50 rounded p-4">
            <div className="text-2xl mb-2">🧠</div>
            <p className="text-gray-600">
              Your behavioral profile will be analyzed using Be.FM AI models
            </p>
          </div>
          <div className="bg-gray-50 rounded p-4">
            <div className="text-2xl mb-2">🏗️</div>
            <p className="text-gray-600">
              Architects will use this data to design better urban spaces
            </p>
          </div>
          <div className="bg-gray-50 rounded p-4">
            <div className="text-2xl mb-2">🌍</div>
            <p className="text-gray-600">
              Help create cities that work better for everyone
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
