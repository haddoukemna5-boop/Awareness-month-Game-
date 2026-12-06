export default function MessageCard({ message }) {
  return (
    <div className="bg-white rounded-2xl shadow p-5 border border-slate-200">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wide text-slate-500">From</p>
          <p className="font-semibold break-words">{message.from}</p>
        </div>
        <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-700">
          {message.channel}
        </span>
      </div>
      {/* Plain text only: links in messages are never clickable */}
      <p className="mt-4 text-lg leading-relaxed break-words">{message.text}</p>
    </div>
  )
}
