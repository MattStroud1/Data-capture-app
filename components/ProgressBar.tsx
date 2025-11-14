interface ProgressBarProps {
  currentModule: number;
  totalModules: number;
}

export default function ProgressBar({ currentModule, totalModules }: ProgressBarProps) {
  const progress = (currentModule / totalModules) * 100;

  return (
    <div className="w-full bg-white shadow-sm">
      <div className="max-w-4xl mx-auto px-4 py-4">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">
            Module {currentModule} of {totalModules}
          </span>
          <span className="text-sm text-gray-500">
            {Math.round(progress)}% complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div
            className="bg-primary h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
}
