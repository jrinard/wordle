import { useState } from 'react'
import './Wordle.css'

const WORDS = [
  'spend',
  'crane',
  'flame',
  'brick',
  'ocean',
  'music',
  'happy',
  'ghost',
]

function pickSecret() {
  return WORDS[Math.floor(Math.random() * WORDS.length)]
}

export default function Wordle() {
  const [secret] = useState(pickSecret)
  const [guess, setGuess] = useState('')
  const [history, setHistory] = useState([])

  const checkGuess = (word) => {
    return word.split('').map((letter, i) => {
      if (letter === secret[i]) {
        return { letter, color: 'green' }
      }

      if (secret.split('').filter((l) => l === letter).length > 0) {
        return { letter, color: 'yellow' }
      }

      return { letter, color: 'gray' }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (guess.length !== 5) return

    const result = checkGuess(guess)
    setHistory((prev) => [...prev, result])
    setGuess('')
  }

  const visibleHistory = history.filter((_, i) => i < 6)

  return (
    <div className="page">
      <div className="container">
        <h2 className="title">Wordle Clone</h2>

        <form className="form" onSubmit={handleSubmit}>
          <input
            className="input"
            value={guess}
            onChange={(e) => setGuess(e.target.value.toLowerCase())}
            maxLength={5}
          />
          <button className="button" type="submit">
            Guess
          </button>
        </form>

        <div className="board">
          {visibleHistory.map((row, rowIndex) => (
            <div key={rowIndex} className="row">
              {row.map((cell, i) => (
                <div key={i} className={`cell ${cell.color}`}>
                  {cell.letter}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
