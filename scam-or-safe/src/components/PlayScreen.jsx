import MessageCard from './MessageCard.jsx'

const label = { scam: '🚩 Scam', safe: '✅ Safe' }

export default function PlayScreen({ message, number, total, choice, onAnswer, onNext }) {
  const answered = choice !== null
  const correct = choice === message.answer

  return (
    <div>
      <p className="text-center font-semibold text-slate-600 mb-4">
        Message {number} of {total}
      </p>

      <MessageCard message={message} />

      {!answered ? (
        <div className="mt-6 grid grid-cols-2 gap-4">
          <button
            onClick={() => onAnswer('scam')}
            className="py-5 rounded-xl bg-red-600 text-white text-xl font-bold hover:bg-red-700"
          >
            🚩 Scam
          </button>
          <button
            onClick={() => onAnswer('safe')}
            className="py-5 rounded-xl bg-green-600 text-white text-xl font-bold hover:bg-green-700"
          >
            ✅ Safe
          </button>
        </div>
      ) : (
        <div
          className={`mt-6 rounded-2xl p-5 border-2 ${
            correct ? 'bg-green-50 border-green-500' : 'bg-red-50 border-red-500'
          }`}
        >
          <p className={`text-2xl font-bold ${correct ? 'text-green-700' : 'text-red-700'}`}>
            {correct ? 'Correct!' : 'Not quite'}
          </p>
          <p className="mt-2 text-lg">
            The right answer: <strong>{label[message.answer]}</strong>
          </p>
          <p className="mt-3 text-slate-700">
            <strong>Why:</strong> {message.why}
          </p>
          <button
            onClick={onNext}
            className="mt-5 w-full py-4 rounded-xl bg-slate-900 text-white text-lg font-bold hover:bg-slate-700"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}
