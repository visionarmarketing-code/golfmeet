import { SurveyAnswers, SurveyStepConfig, SurveyStepId } from "@/types/survey";

export const RELATIONSHIP_CURRENT_PLAYER = "Gioco già a golf";
export const RELATIONSHIP_BEGINNER = "Voglio iniziare ma non ho ancora iniziato";
export const RELATIONSHIP_NOT_INTERESTED = "Non mi interessa / curiosità generica";

export const AGE_OPTIONS = [
  "Meno di 25 anni",
  "25–34 anni",
  "35–44 anni",
  "45–54 anni",
  "55–64 anni",
  "65 anni o più",
] as const;

export const PROFESSION_OPTIONS = [
  "Imprenditore / Libero professionista",
  "Manager / Dirigente",
  "Dipendente",
  "Studente",
  "Pensionato",
  "Altro",
] as const;

export const RELATIONSHIP_OPTIONS = [
  RELATIONSHIP_CURRENT_PLAYER,
  RELATIONSHIP_BEGINNER,
  RELATIONSHIP_NOT_INTERESTED,
] as const;

export const PLAY_FREQUENCY_OPTIONS = [
  "Più volte a settimana",
  "Una volta a settimana",
  "2–3 volte al mese",
  "Una volta al mese o meno",
] as const;

export const CURRENT_PLAYER_PAIN_POINTS_OPTIONS = [
  "Trovare compagni di gioco con cui giocare regolarmente",
  "Trovare campi disponibili nei giorni/orari che voglio",
  "Il costo dei green fee e dell’attrezzatura",
  "Migliorare il mio gioco / trovare un maestro valido",
  "Comprare o vendere attrezzatura usata in modo sicuro",
  "Restare aggiornato su campi, prezzi, eventi nella mia zona",
  "Non ho difficoltà particolari",
] as const;

export const CURRENT_PLAYER_DESIRED_FEATURES_OPTIONS = [
  "Un sistema per trovare compagni di gioco nella mia zona",
  "Recensioni aggiornate dei campi (prezzi, qualità, consigli)",
  "Un marketplace per comprare/vendere attrezzatura usata",
  "Uscite ed eventi organizzati (tornei amatoriali, giri sociali)",
  "Contenuti per migliorare il gioco (video, guide, tips)",
  "Una community di golfisti locali",
] as const;

export const BEGINNER_BARRIERS_OPTIONS = [
  "Non so da dove partire / troppo complesso",
  "Penso sia troppo costoso",
  "Non conosco nessuno che gioca con cui iniziare",
  "Non so quale campo scegliere per iniziare",
  "Non ho abbastanza tempo",
  "Ho paura di sentirmi fuori posto / giudicato",
  "Non so se mi piacerà abbastanza da valere l’investimento",
] as const;

export const BEGINNER_FIRST_STEP_NEEDS_OPTIONS = [
  "Una guida chiara su come iniziare e quanto spendere",
  "Poter provare una lezione o un giro senza impegni",
  "Sapere dove comprare attrezzatura usata a poco prezzo",
  "Trovare qualcuno con cui iniziare insieme",
  "Un evento o un’uscita organizzata per principianti",
  "Capire quali campi sono più adatti a chi inizia nella mia zona",
] as const;

export const SURVEY_STEP_CONFIG: Record<SurveyStepId, SurveyStepConfig> = {
  ageRange: {
    id: "ageRange",
    label: "Quanti anni hai?",
    type: "radio",
    required: true,
    options: [...AGE_OPTIONS],
  },
  profession: {
    id: "profession",
    label: "Che ruolo ricopri professionalmente?",
    type: "radio",
    required: true,
    options: [...PROFESSION_OPTIONS],
  },
  relationshipWithGolf: {
    id: "relationshipWithGolf",
    label: "Qual è il tuo rapporto con il golf?",
    type: "radio",
    required: true,
    options: [...RELATIONSHIP_OPTIONS],
  },
  playFrequency: {
    id: "playFrequency",
    label: "Quanto spesso giochi?",
    type: "radio",
    required: true,
    options: [...PLAY_FREQUENCY_OPTIONS],
  },
  currentPlayerPainPoints: {
    id: "currentPlayerPainPoints",
    label: "Quali sono le difficoltà che incontri più spesso?",
    type: "checkbox",
    required: true,
    helperText: "Puoi selezionare fino a 3 risposte",
    maxSelections: 3,
    options: [...CURRENT_PLAYER_PAIN_POINTS_OPTIONS],
  },
  currentPlayerDesiredFeatures: {
    id: "currentPlayerDesiredFeatures",
    label: "Cosa ti interesserebbe trovare in una piattaforma dedicata al golf?",
    type: "checkbox",
    required: true,
    helperText: "Puoi selezionare fino a 3 risposte",
    maxSelections: 3,
    options: [...CURRENT_PLAYER_DESIRED_FEATURES_OPTIONS],
  },
  beginnerBarriers: {
    id: "beginnerBarriers",
    label: "Cosa ti ha fin qui fermato dall’iniziare?",
    type: "checkbox",
    required: true,
    helperText: "Puoi selezionare fino a 3 risposte",
    maxSelections: 3,
    options: [...BEGINNER_BARRIERS_OPTIONS],
  },
  beginnerFirstStepNeeds: {
    id: "beginnerFirstStepNeeds",
    label: "Cosa ti aiuterebbe di più a fare il primo passo?",
    type: "checkbox",
    required: true,
    helperText: "Puoi selezionare fino a 3 risposte",
    maxSelections: 3,
    options: [...BEGINNER_FIRST_STEP_NEEDS_OPTIONS],
  },
  finalOpenAnswer: {
    id: "finalOpenAnswer",
    label:
      "C’è qualcosa che vorresti che esistesse per il mondo del golf in Italia e che ancora non hai trovato?",
    type: "textarea",
    required: false,
    placeholder: "Scrivi liberamente la tua risposta...",
  },
};

const BASE_STEPS: SurveyStepId[] = ["ageRange", "profession", "relationshipWithGolf"];
const CURRENT_PLAYER_STEPS: SurveyStepId[] = [
  "playFrequency",
  "currentPlayerPainPoints",
  "currentPlayerDesiredFeatures",
];
const BEGINNER_STEPS: SurveyStepId[] = ["beginnerBarriers", "beginnerFirstStepNeeds"];

export function getStepFlow(relationshipWithGolf: SurveyAnswers["relationshipWithGolf"]): SurveyStepId[] {
  const flow = [...BASE_STEPS];

  if (relationshipWithGolf === RELATIONSHIP_CURRENT_PLAYER) {
    flow.push(...CURRENT_PLAYER_STEPS);
  }

  if (relationshipWithGolf === RELATIONSHIP_BEGINNER) {
    flow.push(...BEGINNER_STEPS);
  }

  flow.push("finalOpenAnswer");
  return flow;
}

export const EMPTY_SURVEY_ANSWERS: SurveyAnswers = {
  ageRange: "",
  profession: "",
  relationshipWithGolf: "",
  playFrequency: "",
  currentPlayerPainPoints: [],
  currentPlayerDesiredFeatures: [],
  beginnerBarriers: [],
  beginnerFirstStepNeeds: [],
  finalOpenAnswer: "",
};
