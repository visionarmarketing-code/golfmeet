export function SuccessState() {
  return (
    <div className="animate-step-enter rounded-3xl border border-golf-200 bg-white p-7 shadow-card sm:p-10">
      <div className="mb-5 inline-flex items-center rounded-full bg-golf-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-golf-700">
        Risposta ricevuta
      </div>
      <h2 className="text-2xl font-bold text-slateWarm-900 sm:text-3xl">
        Il questionario è completato, grazie!
      </h2>
      <p className="mt-4 text-sm leading-7 text-slateWarm-700 sm:text-base">
        Le tue risposte ci aiuteranno a costruire una piattaforma più utile, accessibile e vicina ai bisogni
        reali di chi vive o vuole scoprire il golf.
      </p>
      <p className="mt-3 text-sm text-slateWarm-500">Grazie per aver dedicato 2 minuti a Golf Meet.</p>
    </div>
  );
}
