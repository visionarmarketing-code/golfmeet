const SPREADSHEET_ID = "1vgrgw64qPa3GIrHpGLYG6_y5f5sVfnw5nLcTlEcdzfc";
const SHEET_NAME = "Sheet1"; // Cambia con il nome reale del tab

function doPost(e) {
  try {
    const payload = parsePayload_(e);
    const row = mapRow_(payload);

    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SHEET_NAME);
    if (!sheet) {
      throw new Error("Tab sheet non trovato: " + SHEET_NAME);
    }

    sheet.appendRow(row);

    return json_({ ok: true });
  } catch (error) {
    return json_({ ok: false, error: String(error) });
  }
}

function doGet() {
  return json_({ ok: true, message: "Webhook attivo" });
}

function parsePayload_(e) {
  const raw = e && e.postData && e.postData.contents ? e.postData.contents : "{}";

  try {
    const data = JSON.parse(raw);
    return data && typeof data === "object" ? data : {};
  } catch (_err) {
    return {};
  }
}

function s_(value) {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value).trim();
}

function mapRow_(p) {
  return [
    s_(p.submittedAt) || new Date().toISOString(),
    s_(p.ageRange),
    s_(p.profession),
    s_(p.relationshipWithGolf),
    s_(p.playFrequency),
    s_(p.currentPlayerPainPoints),
    s_(p.currentPlayerDesiredFeatures),
    s_(p.beginnerBarriers),
    s_(p.beginnerFirstStepNeeds),
    s_(p.finalOpenAnswer),
    s_(p.source),
    s_(p.medium),
    s_(p.campaign),
    s_(p.content),
    s_(p.term),
    s_(p.landingPage),
    s_(p.userAgent)
  ];
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
