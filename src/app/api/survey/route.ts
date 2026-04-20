import { NextRequest, NextResponse } from "next/server";

import {
  AGE_OPTIONS,
  BEGINNER_BARRIERS_OPTIONS,
  BEGINNER_FIRST_STEP_NEEDS_OPTIONS,
  CURRENT_PLAYER_DESIRED_FEATURES_OPTIONS,
  CURRENT_PLAYER_PAIN_POINTS_OPTIONS,
  PLAY_FREQUENCY_OPTIONS,
  PROFESSION_OPTIONS,
  RELATIONSHIP_BEGINNER,
  RELATIONSHIP_CURRENT_PLAYER,
  RELATIONSHIP_NOT_INTERESTED,
  RELATIONSHIP_OPTIONS,
} from "@/lib/surveyConstants";
import { appendSurveyToGoogleSheets } from "@/lib/googleSheets";
import { SurveySheetRow, SurveySubmissionRequest } from "@/types/survey";

export const runtime = "nodejs";

function toCleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function toCleanArray(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.map((item) => toCleanString(item)).filter(Boolean);
}

function inOptions(option: string, options: readonly string[]): boolean {
  return options.includes(option);
}

function validateSelections(
  values: string[],
  options: readonly string[],
  fieldName: string,
  required: boolean,
): { ok: boolean; error?: string } {
  if (required && values.length === 0) {
    return { ok: false, error: `${fieldName}: seleziona almeno una risposta.` };
  }

  if (values.length > 3) {
    return { ok: false, error: `${fieldName}: massimo 3 selezioni.` };
  }

  const hasInvalidValue = values.some((item) => !inOptions(item, options));
  if (hasInvalidValue) {
    return { ok: false, error: `${fieldName}: contiene valori non validi.` };
  }

  return { ok: true };
}

function buildSheetPayload(
  requestData: SurveySubmissionRequest,
  request: NextRequest,
): { ok: true; payload: SurveySheetRow } | { ok: false; error: string } {
  const ageRange = toCleanString(requestData.ageRange);
  const profession = toCleanString(requestData.profession);
  const relationshipWithGolf = toCleanString(requestData.relationshipWithGolf);
  const finalOpenAnswer = toCleanString(requestData.finalOpenAnswer);

  if (!inOptions(ageRange, AGE_OPTIONS)) {
    return { ok: false, error: "Età non valida." };
  }

  if (!inOptions(profession, PROFESSION_OPTIONS)) {
    return { ok: false, error: "Professione non valida." };
  }

  if (!inOptions(relationshipWithGolf, RELATIONSHIP_OPTIONS)) {
    return { ok: false, error: "Rapporto con il golf non valido." };
  }

  let playFrequency = "";
  let currentPlayerPainPoints = "";
  let currentPlayerDesiredFeatures = "";
  let beginnerBarriers = "";
  let beginnerFirstStepNeeds = "";

  if (relationshipWithGolf === RELATIONSHIP_CURRENT_PLAYER) {
    const frequencyValue = toCleanString(requestData.playFrequency);
    if (!inOptions(frequencyValue, PLAY_FREQUENCY_OPTIONS)) {
      return { ok: false, error: "Frequenza di gioco non valida." };
    }

    const painPoints = toCleanArray(requestData.currentPlayerPainPoints);
    const desiredFeatures = toCleanArray(requestData.currentPlayerDesiredFeatures);

    const painPointValidation = validateSelections(
      painPoints,
      CURRENT_PLAYER_PAIN_POINTS_OPTIONS,
      "Difficoltà giocatori attuali",
      true,
    );
    if (!painPointValidation.ok) {
      return { ok: false, error: painPointValidation.error ?? "Dati non validi." };
    }

    const desiredFeaturesValidation = validateSelections(
      desiredFeatures,
      CURRENT_PLAYER_DESIRED_FEATURES_OPTIONS,
      "Feature desiderate",
      true,
    );
    if (!desiredFeaturesValidation.ok) {
      return { ok: false, error: desiredFeaturesValidation.error ?? "Dati non validi." };
    }

    playFrequency = frequencyValue;
    currentPlayerPainPoints = painPoints.join(" | ");
    currentPlayerDesiredFeatures = desiredFeatures.join(" | ");
  } else if (relationshipWithGolf === RELATIONSHIP_BEGINNER) {
    const barriers = toCleanArray(requestData.beginnerBarriers);
    const firstStepNeeds = toCleanArray(requestData.beginnerFirstStepNeeds);

    const barriersValidation = validateSelections(
      barriers,
      BEGINNER_BARRIERS_OPTIONS,
      "Barriere principianti",
      true,
    );
    if (!barriersValidation.ok) {
      return { ok: false, error: barriersValidation.error ?? "Dati non validi." };
    }

    const firstStepNeedsValidation = validateSelections(
      firstStepNeeds,
      BEGINNER_FIRST_STEP_NEEDS_OPTIONS,
      "Aiuti primo passo",
      true,
    );
    if (!firstStepNeedsValidation.ok) {
      return { ok: false, error: firstStepNeedsValidation.error ?? "Dati non validi." };
    }

    beginnerBarriers = barriers.join(" | ");
    beginnerFirstStepNeeds = firstStepNeeds.join(" | ");
  } else if (relationshipWithGolf === RELATIONSHIP_NOT_INTERESTED) {
    playFrequency = "";
    currentPlayerPainPoints = "";
    currentPlayerDesiredFeatures = "";
    beginnerBarriers = "";
    beginnerFirstStepNeeds = "";
  }

  const payload: SurveySheetRow = {
    submittedAt: new Date().toISOString(),
    ageRange,
    profession,
    relationshipWithGolf,
    playFrequency,
    currentPlayerPainPoints,
    currentPlayerDesiredFeatures,
    beginnerBarriers,
    beginnerFirstStepNeeds,
    finalOpenAnswer,
    source: toCleanString(requestData.source),
    medium: toCleanString(requestData.medium),
    campaign: toCleanString(requestData.campaign),
    content: toCleanString(requestData.content),
    term: toCleanString(requestData.term),
    landingPage: toCleanString(requestData.landingPage) || request.headers.get("referer") || "",
    userAgent: toCleanString(requestData.userAgent) || request.headers.get("user-agent") || "",
  };

  return { ok: true, payload };
}

export async function POST(request: NextRequest) {
  let body: SurveySubmissionRequest | null = null;

  try {
    body = (await request.json()) as SurveySubmissionRequest;
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Body JSON non valido.",
      },
      { status: 400 },
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      {
        ok: false,
        error: "Body JSON non valido.",
      },
      { status: 400 },
    );
  }

  const parsed = buildSheetPayload(body, request);

  if (!parsed.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error,
      },
      { status: 400 },
    );
  }

  try {
    await appendSurveyToGoogleSheets(parsed.payload);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Survey submission failed:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Non siamo riusciti a salvare la risposta. Riprova tra poco.",
      },
      { status: 500 },
    );
  }
}
