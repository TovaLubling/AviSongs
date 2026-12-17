import './Confetti.css'

const CONFETTI_COLORS = ['#4fd8dc', '#ffe14d', '#ff8ac6', '#b6ee3a', '#ff8a5c', '#c795ff', '#ffffff']

// הפיזור מחושב לפי המספר הסידורי, כך שהוא נראה אקראי ונשאר יציב.
const CONFETTI = Array.from({ length: 54 }, (_, i) => {
  const spread = (i * 0.618) % 1
  const other = (i * 0.377) % 1
  return {
    '--x': `${spread * 100}%`,
    '--size': `${10 + other * 16}px`,
    '--color': CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    '--time': `${2.2 + other * 2}s`,
    '--delay': `${((i * 0.271) % 1) * 0.9}s`,
    '--sway': `${(other - 0.5) * 240}px`,
    '--turn': `${(spread - 0.5) * 1400}deg`,
  }
})

export default function Confetti() {
  return (
    <div className="burst" aria-hidden="true">
      {CONFETTI.map((style, i) => <i key={i} style={style} />)}
    </div>
  )
}
