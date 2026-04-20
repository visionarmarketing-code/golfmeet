import { google } from "googleapis";

import { SurveySheetRow } from "@/types/survey";

const DEFAULT_SPREADSHEET_ID = "1vgrgw64qPa3GIrHpGLYG6_y5f5sVfnw5nLcTlEcdzfc";

function toRowArray(payload: SurveySheetRow): string[] {
  return [
    payload.submittedAt,
    payload.ageRange,
    payload.profession,
    payload.relationshipWithGolf,
    payload.playFrequency,
    payload.currentPlayerPainPoints,
    payload.currentPlayerDesiredFeatures,
    payload.beginnerBarriers,
    payload.beginnerFirstStepNeeds,
    payload.finalOpenAnswer,
    payload.source,
    payload.medium,
    payload.campaign,
    payload.content,
    payload.term,
    payload.landingPage,
    payload.userAgent,
  ];
}

async function appendWithAppsScript(payload: SurveySheetRow): Promise<void> {
  const endpoint = process.env.GOOGLE_APPS_SCRIPT_WEBHOOK_URL;

  if (!endpoint) {
    throw new Error("GOOGLE_APPS_SCRIPT_WEBHOOK_URL non configurato.");
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(process.env.GOOGLE_APPS_SCRIPT_SECRET
        ? { "x-webhook-secret": process.env.GOOGLE_APPS_SCRIPT_SECRET }
        : {}),
    },
    body: JSON.stringify({
      payload,
      row: toRowArray(payload),
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const bodyText = await response.text().catch(() => "");
    throw new Error(`Webhook Apps Script non disponibile (${response.status}): ${bodyText}`);
  }
}

async function appendWithServiceAccount(payload: SurveySheetRow): Promise<void> {
  const serviceAccountEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(/\\n/g, "\n");
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID ?? DEFAULT_SPREADSHEET_ID;
  const sheetName = process.env.GOOGLE_SHEETS_SHEET_NAME ?? "Sheet1";

  if (!serviceAccountEmail || !privateKey) {
    throw new Error(
      "Credenziali service account mancanti. Imposta GOOGLE_SERVICE_ACCOUNT_EMAIL e GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY.",
    );
  }

  const auth = new google.auth.JWT({
    email: serviceAccountEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });
  await sheets.spreadsheets.values.append({
    spreadsheetId,
    range: `${sheetName}!A:Q`,
    valueInputOption: "USER_ENTERED",
    requestBody: {
      values: [toRowArray(payload)],
    },
  });
}

export async function appendSurveyToGoogleSheets(payload: SurveySheetRow): Promise<void> {
  const mode = process.env.GOOGLE_SHEETS_SUBMISSION_MODE ?? "service_account";

  if (mode === "mock") {
    console.log("Mock survey submission:", payload);
    return;
  }

  if (mode === "apps_script") {
    await appendWithAppsScript(payload);
    return;
  }

  await appendWithServiceAccount(payload);
}
