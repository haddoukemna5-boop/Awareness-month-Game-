import { useState } from 'react'
import messages from './data/messages.js'
import StartScreen from './components/StartScreen.jsx'
import PlayScreen from './components/PlayScreen.jsx'
import ResultsScreen from './components/ResultsScreen.jsx'

export default function App() {
  const [screen, setScreen] = useState('start') // 'start' | 'play' | 'results'
  const [index, setIndex] = useState(0)
  const [choice, setChoice] = useState(null) // null until the player answers
  const [score, setScore] = useState(0)
  const [wrong, setWrong] = useState([])

  const message = messages[index]

  function startGame() {
    setIndex(0)
    setChoice(null)
    setScore(0)
    setWrong([])
    setScreen('play')
  }

  function answer(picked) {
    setChoice(picked)
    if (picked === message.answer) {
      setScore((s) => s + 1)
    } else {
      setWrong((w) => [...w, message])
    }
  }

  function next() {
    if (index + 1 < messages.length) {
      setIndex(index + 1)
      setChoice(null)
    } else {
      setScreen('results')
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900">
      <main className="flex-1 w-full max-w-xl mx-auto px-4 py-8">
        {screen === 'start' && <StartScreen onPlay={startGame} />}
        {screen === 'play' && (
          <PlayScreen
            message={message}
            number={index + 1}
            total={messages.length}
            choice={choice}
            onAnswer={answer}
            onNext={next}
          />
        )}
        {screen === 'results' && (
          <ResultsScreen
            score={score}
            total={messages.length}
            wrong={wrong}
            onPlayAgain={startGame}
          />
        )}
      </main>
      <footer className="py-4 px-4 text-center text-sm text-slate-500">
        Training simulation – all messages are fictional.
      </footer>
    </div>
  )
}
