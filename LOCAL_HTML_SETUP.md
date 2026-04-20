# Setup rapido (HTML locale + Google Sheet)

1. Apri Google Apps Script e crea un nuovo progetto.
2. Incolla il contenuto di [google-apps-script-webhook.gs](/Users/noonic/Documents/Progetti/Golf Meet/Golf Meet | Codex Repo/google-apps-script-webhook.gs).
3. Imposta `SHEET_NAME` con il nome reale del tab del tuo foglio.
4. Deploy:
   - `Deploy` -> `New deployment` -> `Web app`
   - `Execute as`: `Me`
   - `Who has access`: `Anyone`
5. Copia la URL Web App generata.
6. Apri [local-survey.html](/Users/noonic/Documents/Progetti/Golf Meet/Golf Meet | Codex Repo/local-survey.html) e sostituisci:
   - `const APPS_SCRIPT_WEB_APP_URL = "INCOLLA_QUI_LA_TUA_WEB_APP_URL";`
7. Apri `local-survey.html` nel browser e invia una risposta di test.

Mapping colonne (ordine A:Q) già pronto nello script:
1. submittedAt
2. ageRange
3. profession
4. relationshipWithGolf
5. playFrequency
6. currentPlayerPainPoints
7. currentPlayerDesiredFeatures
8. beginnerBarriers
9. beginnerFirstStepNeeds
10. finalOpenAnswer
11. source
12. medium
13. campaign
14. content
15. term
16. landingPage
17. userAgent
