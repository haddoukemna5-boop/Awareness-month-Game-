export default function StartScreen({ onPlay }) {
  return (
    <div className="flex flex-col items-center text-center pt-16">
      <h1 className="text-4xl sm:text-5xl font-extrabold">Scam or Safe?</h1>
      <p className="mt-2 text-sm font-semibold uppercase tracking-wide text-emerald-700">
        Banking Edition
      </p>
      <p className="mt-6 text-lg text-slate-700">
        You work at Al Waha Bank. Can you spot the scams?
      </p>
      <button
        onClick={onPlay}
        className="mt-10 w-full sm:w-auto px-12 py-4 rounded-xl bg-slate-900 text-white text-xl font-bold hover:bg-slate-700"
      >
        Play
      </button>
    </div>
  )
}
