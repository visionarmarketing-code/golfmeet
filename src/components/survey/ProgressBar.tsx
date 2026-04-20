interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = Math.max(0, Math.min(100, (currentStep / totalSteps) * 100));

  return (
    <div className="mb-7">
      <div className="mb-2 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slateWarm-500">
        <span>Progresso</span>
        <span>
          Passo {currentStep} di {totalSteps}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slateWarm-100">
        <div
          className="h-full rounded-full bg-gradient-to-r from-golf-500 to-golf-400 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
