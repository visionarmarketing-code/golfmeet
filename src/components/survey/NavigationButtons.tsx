interface NavigationButtonsProps {
  canGoBack: boolean;
  isLastStep: boolean;
  isCurrentStepValid: boolean;
  isSubmitting: boolean;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export function NavigationButtons({
  canGoBack,
  isLastStep,
  isCurrentStepValid,
  isSubmitting,
  onBack,
  onNext,
  onSubmit,
}: NavigationButtonsProps) {
  return (
    <div className="mt-8 flex items-center justify-between gap-3">
      <button
        type="button"
        onClick={onBack}
        disabled={!canGoBack || isSubmitting}
        className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slateWarm-300 px-4 text-sm font-semibold text-slateWarm-700 transition hover:border-slateWarm-500 hover:text-slateWarm-900 disabled:cursor-not-allowed disabled:opacity-40"
      >
        Indietro
      </button>

      {isLastStep ? (
        <button
          type="button"
          onClick={onSubmit}
          disabled={!isCurrentStepValid || isSubmitting}
          className="inline-flex min-h-11 min-w-40 items-center justify-center rounded-xl bg-golf-600 px-5 text-sm font-semibold text-white shadow-md shadow-golf-700/20 transition hover:bg-golf-700 disabled:cursor-not-allowed disabled:bg-golf-300"
        >
          {isSubmitting ? "Invio in corso..." : "Invia la tua risposta"}
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          disabled={!isCurrentStepValid || isSubmitting}
          className="inline-flex min-h-11 min-w-32 items-center justify-center rounded-xl bg-golf-600 px-5 text-sm font-semibold text-white shadow-md shadow-golf-700/20 transition hover:bg-golf-700 disabled:cursor-not-allowed disabled:bg-golf-300"
        >
          Avanti
        </button>
      )}
    </div>
  );
}
