# Golf Meet Survey MVP

Landing survey mobile-first in stile Google Forms evoluto, realizzato con Next.js + Tailwind CSS.

## Stack

- Next.js (App Router)
- React
- Tailwind CSS
- API route server-side per invio sicuro a Google Sheets

## Avvio

1. Installa dipendenze:

```bash
npm install
```

2. Crea `.env.local` da `.env.example` e configura una delle modalita:
- `service_account` (default, consigliata)
- `apps_script`
- `mock` (solo test locale)

3. Avvia in locale:

```bash
npm run dev
```

4. Apri [http://localhost:3000](http://localhost:3000)

## Invio a Google Sheets (sicuro lato server)

### Opzione 1: Service Account (Next.js API route)

Imposta in `.env.local`:

- `GOOGLE_SHEETS_SUBMISSION_MODE=service_account`
- `GOOGLE_SHEETS_SPREADSHEET_ID=1vgrgw64qPa3GIrHpGLYG6_y5f5sVfnw5nLcTlEcdzfc`
- `GOOGLE_SHEETS_SHEET_NAME=<nome-tab-sheet>`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL=<email service account>`
- `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY=<private key con \\n>`

Condividi lo Sheet con l'email del service account in modifica.

### Opzione 2: Google Apps Script Webhook

Imposta in `.env.local`:

- `GOOGLE_SHEETS_SUBMISSION_MODE=apps_script`
- `GOOGLE_APPS_SCRIPT_WEBHOOK_URL=<url web app>`
- `GOOGLE_APPS_SCRIPT_SECRET=<segreto opzionale>`

L'API route inoltra un payload JSON al webhook senza esporre credenziali sul frontend.

## Colonne e mapping (ordine esatto A:Q)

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

Note:
- campi checkbox sono salvati come stringa con separatore `" | "`
- campi saltati per branching sono stringhe vuote
- `submittedAt` e in formato ISO

