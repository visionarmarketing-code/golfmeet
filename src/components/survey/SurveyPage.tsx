"use client";

import { useEffect, useMemo, useState } from "react";

import {
  EMPTY_SURVEY_ANSWERS,
  RELATIONSHIP_BEGINNER,
  RELATIONSHIP_CURRENT_PLAYER,
  SURVEY_STEP_CONFIG,
  getStepFlow,
} from "@/lib/surveyConstants";
import { SurveyAnswers, SurveyMetaFields, SurveyStepId, SurveySubmissionRequest } from "@/types/survey";

import { NavigationButtons } from "./NavigationButtons";
import { OptionCard } from "./OptionCard";
import { ProgressBar } from "./ProgressBar";
import { SuccessState } from "./SuccessState";

const EMPTY_META: SurveyMetaFields = {
  source: "",
  medium: "",
  campaign: "",
  content: "",
  term: "",
  landingPage: "",
  userAgent: "",
};

function isStepValid(stepId: SurveyStepId, answers: SurveyAnswers): boolean {
  const step = SURVEY_STEP_CONFIG[stepId];
  const value = answers[stepId];

  if (!step.required) {
    return true;
  }

  if (step.type === "radio") {
    return typeof value === "string" && value.trim().length > 0;
  }

  if (step.type === "checkbox") {
    const selected = Array.isArray(value) ? value : [];
    const maxSelections = step.maxSelections ?? Infinity;
    return selected.length > 0 && selected.length <= maxSelections;
  }

  if (step.type === "textarea") {
    return typeof value === "string" && value.trim().length > 0;
  }

  return false;
}

function getFirstInvalidStepIndex(stepIds: SurveyStepId[], answers: SurveyAnswers): number {
  return stepIds.findIndex((stepId) => !isStepValid(stepId, answers));
}

export function SurveyPage() {
  const [answers, setAnswers] = useState<SurveyAnswers>(EMPTY_SURVEY_ANSWERS);
  const [metaFields, setMetaFields] = useState<SurveyMetaFields>(EMPTY_META);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [stepError, setStepError] = useState("");
  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const stepFlow = useMemo(() => getStepFlow(answers.relationshipWithGolf), [answers.relationshipWithGolf]);
  const currentStepId = stepFlow[currentStepIndex];
  const currentStep = SURVEY_STEP_CONFIG[currentStepId];
  const isLastStep = currentStepIndex === stepFlow.length - 1;
  const currentStepIsValid = isStepValid(currentStepId, answers);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    setMetaFields({
      source: params.get("utm_source") ?? "",
      medium: params.get("utm_medium") ?? "",
      campaign: params.get("utm_campaign") ?? "",
      content: params.get("utm_content") ?? "",
      term: params.get("utm_term") ?? "",
      landingPage: window.location.href,
      userAgent: window.navigator.userAgent,
    });
  }, []);

  useEffect(() => {
    if (currentStepIndex > stepFlow.length - 1) {
      setCurrentStepIndex(stepFlow.length - 1);
    }
  }, [currentStepIndex, stepFlow.length]);

  const clearErrorFeedback = () => {
    setStepError("");
    setSubmitError("");
  };

  const handleRadioChange = (stepId: SurveyStepId, value: string) => {
    clearErrorFeedback();

    setAnswers((previous) => {
      const next: SurveyAnswers = {
        ...previous,
        [stepId]: value,
      };

      if (stepId === "relationshipWithGolf") {
        if (value === RELATIONSHIP_CURRENT_PLAYER) {
          next.beginnerBarriers = [];
          next.beginnerFirstStepNeeds = [];
        } else if (value === RELATIONSHIP_BEGINNER) {
          next.playFrequency = "";
          next.currentPlayerPainPoints = [];
          next.currentPlayerDesiredFeatures = [];
        } else {
          next.playFrequency = "";
          next.currentPlayerPainPoints = [];
          next.currentPlayerDesiredFeatures = [];
          next.beginnerBarriers = [];
          next.beginnerFirstStepNeeds = [];
        }
      }

      return next;
    });
  };

  const handleCheckboxToggle = (stepId: SurveyStepId, option: string) => {
    clearErrorFeedback();

    const maxSelections = SURVEY_STEP_CONFIG[stepId].maxSelections ?? Infinity;
    let hitMaxSelections = false;

    setAnswers((previous) => {
      const currentValues = (previous[stepId] as string[]) ?? [];
      const alreadySelected = currentValues.includes(option);

      if (alreadySelected) {
        return {
          ...previous,
          [stepId]: currentValues.filter((value) => value !== option),
        };
      }

      if (currentValues.length >= maxSelections) {
        hitMaxSelections = true;
        return previous;
      }

      return {
        ...previous,
        [stepId]: [...currentValues, option],
      };
    });

    if (hitMaxSelections) {
      setStepError(`Puoi selezionare al massimo ${maxSelections} opzioni.`);
    }
  };

  const handleTextareaChange = (value: string) => {
    clearErrorFeedback();
    setAnswers((previous) => ({ ...previous, finalOpenAnswer: value }));
  };

  const handleBack = () => {
    clearErrorFeedback();
    setCurrentStepIndex((previous) => Math.max(previous - 1, 0));
  };

  const handleNext = () => {
    if (!currentStepIsValid) {
      setStepError("Completa questa domanda per proseguire.");
      return;
    }

    clearErrorFeedback();
    setCurrentStepIndex((previous) => Math.min(previous + 1, stepFlow.length - 1));
  };

  const handleSubmit = async () => {
    const firstInvalidStepIndex = getFirstInvalidStepIndex(stepFlow, answers);

    if (firstInvalidStepIndex !== -1) {
      setCurrentStepIndex(firstInvalidStepIndex);
      setStepError("Controlla i campi obbligatori prima di inviare.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");

    const payload: SurveySubmissionRequest = {
      ...answers,
      ...metaFields,
      finalOpenAnswer: answers.finalOpenAnswer.trim(),
    };

    try {
      const response = await fetch("/api/survey", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const responseBody = (await response.json().catch(() => ({}))) as { error?: string };
        throw new Error(responseBody.error ?? "Errore durante l’invio");
      }

      setIsSubmitted(true);
    } catch {
      setSubmitError("Invio non riuscito. Riprova tra qualche secondo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedCount =
    currentStep.type === "checkbox" ? ((answers[currentStep.id] as string[]) ?? []).length : 0;

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-10">
      <header className="mb-5 rounded-3xl border border-golf-100 bg-white/85 p-5 shadow-sm backdrop-blur sm:mb-7 sm:p-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full bg-golf-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-golf-700">
            Golf Meet | Ricerca di Mercato
          </span>
          <span className="inline-flex items-center rounded-full bg-sand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slateWarm-700">
            Anonimo
          </span>
        </div>
        <h1 className="text-2xl font-bold leading-tight text-slateWarm-900 sm:text-4xl">
          Il golf che vorresti? Creiamolo insieme
        </h1>
        <p className="mt-4 text-sm leading-7 text-slateWarm-700 sm:text-base">
          Stiamo progettando una piattaforma pensata per chi ama il golf e per chi vuole avvicinarsi a questo
          mondo: migliori campi, prezzi trasparenti, nuove connessioni e un’esperienza meno snob e più aperta a tutti.
        </p>
        <p className="mt-3 text-sm leading-7 text-slateWarm-700 sm:text-base">
          Il questionario è TOTALMENTE ANONIMO: nessuna mail, nessun numero di telefono, solo 2 minuti per aiutarci a
          creare la prima piattaforma costruita davvero intorno agli amanti di questo fantastico sport!
        </p>
      </header>

      {isSubmitted ? (
        <SuccessState />
      ) : (
        <section className="rounded-3xl border border-white/70 bg-white p-5 shadow-card sm:p-8" aria-live="polite">
          <ProgressBar currentStep={currentStepIndex + 1} totalSteps={stepFlow.length} />

          <div key={currentStep.id} className="animate-step-enter">
            <fieldset className="space-y-4">
              <legend className="text-xl font-semibold leading-snug text-slateWarm-900 sm:text-2xl">
                {currentStep.label}
              </legend>

              {currentStep.required ? (
                <p className="text-sm font-medium text-slateWarm-500">Domanda obbligatoria</p>
              ) : (
                <p className="text-sm font-medium text-slateWarm-500">Domanda facoltativa</p>
              )}

              {currentStep.type === "radio" && currentStep.options ? (
                <div className="space-y-3">
                  {currentStep.options.map((option) => (
                    <OptionCard
                      key={option}
                      type="radio"
                      name={currentStep.id}
                      value={option}
                      label={option}
                      checked={(answers[currentStep.id] as string) === option}
                      onChange={(value) => handleRadioChange(currentStep.id, value)}
                    />
                  ))}
                </div>
              ) : null}

              {currentStep.type === "checkbox" && currentStep.options ? (
                <div>
                  <div className="mb-2 flex items-center justify-between text-sm text-slateWarm-500">
                    <span>{currentStep.helperText}</span>
                    <span>
                      {selectedCount}/{currentStep.maxSelections}
                    </span>
                  </div>
                  <div className="space-y-3">
                    {currentStep.options.map((option) => {
                      const selected = ((answers[currentStep.id] as string[]) ?? []).includes(option);
                      const maxSelections = currentStep.maxSelections ?? Infinity;
                      const disabled = !selected && selectedCount >= maxSelections;

                      return (
                        <OptionCard
                          key={option}
                          type="checkbox"
                          name={currentStep.id}
                          value={option}
                          label={option}
                          checked={selected}
                          disabled={disabled}
                          onChange={(value) => handleCheckboxToggle(currentStep.id, value)}
                        />
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {currentStep.type === "textarea" ? (
                <textarea
                  value={answers.finalOpenAnswer}
                  onChange={(event) => handleTextareaChange(event.target.value)}
                  placeholder={currentStep.placeholder}
                  rows={5}
                  className="w-full rounded-2xl border border-slateWarm-200 bg-white px-4 py-3 text-sm leading-7 text-slateWarm-900 outline-none transition placeholder:text-slateWarm-400 focus:border-golf-500 focus:ring-2 focus:ring-golf-100 sm:text-base"
                />
              ) : null}
            </fieldset>
          </div>

          {stepError ? <p className="mt-4 text-sm font-medium text-red-600">{stepError}</p> : null}
          {submitError ? <p className="mt-4 text-sm font-medium text-red-600">{submitError}</p> : null}

          <NavigationButtons
            canGoBack={currentStepIndex > 0}
            isLastStep={isLastStep}
            isCurrentStepValid={currentStepIsValid}
            isSubmitting={isSubmitting}
            onBack={handleBack}
            onNext={handleNext}
            onSubmit={handleSubmit}
          />
        </section>
      )}
    </div>
  );
}
