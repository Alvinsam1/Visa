interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
  steps: string[];
}

export function ProgressBar({ currentStep, totalSteps, steps }: ProgressBarProps) {
  return (
    <div className="mb-8">
      {/* Progress indicators */}
      <div className="flex items-center gap-1 mb-6">
        {Array.from({ length: totalSteps }).map((_, i) => {
          const step = i + 1;
          const isComplete = step < currentStep;
          const isCurrent = step === currentStep;

          return (
            <div key={step} className="flex items-center flex-1">
              <div
                className={`h-3 w-full rounded-full transition-colors ${
                  isComplete ? "bg-green-500" : isCurrent ? "bg-blue-600" : "bg-slate-200"
                }`}
              />
            </div>
          );
        })}
      </div>

      {/* Step label */}
      <div className="text-center">
        <p className="text-sm text-slate-600 mb-1">Step {currentStep} of {totalSteps}</p>
        <h2 className="text-xl font-semibold text-slate-900">{steps[currentStep - 1]}</h2>
      </div>
    </div>
  );
}
