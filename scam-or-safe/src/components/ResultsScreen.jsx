export default function ResultsScreen({ score, total, wrong, onPlayAgain }) {
  return (
    <div>
      <h2 className="text-3xl font-extrabold text-center pt-6">
        You scored {score} out of {total}
      </h2>

      {wrong.length === 0 ? (
        <p className="mt-6 text-center text-lg text-green-700 font-semibold">
          Perfect score – you spotted every one!
        </p>
      ) : (
        <div className="mt-8">
          <h3 className="text-lg font-bold mb-3">Messages you got wrong</h3>
          <ul className="space-y-4">
            {wrong.map((m) => (
              <li key={m.id} className="bg-white rounded-2xl shadow p-4 border border-slate-200">
                <p className="text-sm text-slate-500">
                  {m.channel} · {m.from}
                </p>
                <p className="mt-2 break-words">{m.text}</p>
                <p className="mt-3">
                  Answer:{' '}
                  <strong className={m.answer === 'scam' ? 'text-red-700' : 'text-green-700'}>
                    {m.answer === 'scam' ? '🚩 Scam' : '✅ Safe'}
                  </strong>
                </p>
                <p className="mt-1 text-slate-700">
                  <strong>Why:</strong> {m.why}
                </p>
              </li>
            ))}
          </ul>
        </div>
      )}

      <button
        onClick={onPlayAgain}
        className="mt-8 w-full py-4 rounded-xl bg-slate-900 text-white text-lg font-bold hover:bg-slate-700"
      >
        Play again
      </button>
    </div>
  )
}
