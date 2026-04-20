import { SurveyPage } from "@/components/survey/SurveyPage";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slateWarm-50 bg-hero-glow">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.2),rgba(248,248,246,0.9))]" />
      <div className="relative z-10">
        <SurveyPage />
      </div>
    </main>
  );
}
