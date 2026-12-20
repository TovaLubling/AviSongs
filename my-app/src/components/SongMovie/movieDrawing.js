// כל הציורים של הסרט. הזמן (time) הוא המקום בשיר בשניות, ולכן הסרט תמיד צמוד למוזיקה.
const INK = '#061012'
const PARTY_COLORS = ['#ffffff', '#ffe14d', '#ff8ac6', '#7ff3ff', '#b6ee3a']
const SCENE_SECONDS = 8
const TURN = Math.PI * 2

function drawRays(pen, width, height, time, color) {
  const rayCount = 20
  const radius = Math.hypot(width, height)
  pen.fillStyle = color
  pen.fillRect(0, 0, width, height)
  pen.fillStyle = 'rgb(255 255 255 / 20%)'
  for (let i = 0; i < rayCount; i += 1) {
    const angle = (i / rayCount) * TURN + time * 0.12
    pen.beginPath()
    pen.moveTo(width / 2, height * 0.42)
    pen.arc(width / 2, height * 0.42, radius, angle, angle + TURN / rayCount / 2)
    pen.fill()
  }
}

function drawNotes(pen, width, height, time, bass) {
  pen.textAlign = 'center'
  for (let i = 0; i < 14; i += 1) {
    const progress = (time * (0.05 + (i % 4) * 0.012) + i * 0.618) % 1
    const x = ((i * 0.271 + 0.04) % 1) * width + Math.sin(time + i) * width * 0.02
    pen.font = `700 ${height * (0.08 + (i % 3) * 0.02) * (1 + bass * 0.3)}px sans-serif`
    pen.fillStyle = PARTY_COLORS[i % PARTY_COLORS.length]
    pen.globalAlpha = Math.sin(progress * Math.PI)
    pen.fillText(i % 2 ? '♫' : '♪', x, height * (1.05 - progress * 1.1))
  }
  pen.globalAlpha = 1
}

function drawBars(pen, width, height, levels) {
  const barCount = 32
  const step = width / barCount
  pen.fillStyle = 'rgb(6 16 18 / 45%)'
  for (let i = 0; i < barCount; i += 1) {
    const fromCenter = Math.abs(i - (barCount - 1) / 2)
    const level = levels ? levels[2 + Math.floor(fromCenter * 5)] / 255 : 0
    const bar = Math.max(height * 0.02, level * height * 0.4)
    pen.fillRect(i * step + step * 0.15, height - bar, step * 0.7, bar)
  }
}

// התמונה של השיר במסגרת לבנה, רוקדת מצד לצד.
function drawPicture(pen, cover, size, time) {
  pen.rotate(Math.sin(time * 1.6) * 0.07)
  pen.fillStyle = '#ffffff'
  pen.fillRect(-size * 0.54, -size * 0.54, size * 1.08, size * 1.08)
  pen.drawImage(cover, -size / 2, -size / 2, size, size)
}

// תקליט מסתובב, והתמונה של השיר במרכז שלו.
function drawRecord(pen, cover, size, time, color) {
  pen.rotate(time * 0.9)
  pen.fillStyle = INK
  pen.beginPath()
  pen.arc(0, 0, size * 0.56, 0, TURN)
  pen.fill()
  pen.strokeStyle = 'rgb(255 255 255 / 22%)'
  pen.lineWidth = size * 0.006
  for (let ring = 0.4; ring < 0.55; ring += 0.04) {
    pen.beginPath()
    pen.arc(0, 0, size * ring, 0.3, TURN - 0.5)
    pen.stroke()
  }
  pen.beginPath()
  pen.arc(0, 0, size * 0.36, 0, TURN)
  pen.fillStyle = color
  pen.fill()
  if (cover) {
    pen.clip()
    pen.drawImage(cover, -size * 0.36, -size * 0.36, size * 0.72, size * 0.72)
  } else {
    pen.fillStyle = INK
    pen.font = `700 ${size * 0.5}px sans-serif`
    pen.textAlign = 'center'
    pen.fillText('♫', 0, size * 0.17)
  }
}

// שם השיר, וכל אות קופצת בתורה.
function drawName(pen, name, width, height, time, bass) {
  const isHebrew = /[א-ת]/.test(name)
  const setFont = (size) => { pen.font = `700 ${size}px Karantina, Impact, sans-serif` }
  let size = height * 0.2
  setFont(size)
  size *= Math.min(1, (width * 0.9) / pen.measureText(name).width)
  setFont(size)
  pen.textAlign = 'center'
  pen.lineJoin = 'round'
  pen.lineWidth = size * 0.2
  pen.strokeStyle = INK

  const letters = [...name]
  const widths = letters.map((letter) => pen.measureText(letter).width)
  const direction = isHebrew ? -1 : 1
  let edge = width / 2 - (direction * widths.reduce((sum, letterWidth) => sum + letterWidth, 0)) / 2
  const places = letters.map((letter, i) => {
    const x = edge + (direction * widths[i]) / 2
    edge += direction * widths[i]
    const hop = Math.max(0, Math.sin(time * 4 - i * 0.5)) * size * (0.08 + bass * 0.2)
    return { letter, x, y: height * 0.91 - hop }
  })
  places.forEach(({ letter, x, y }) => pen.strokeText(letter, x, y))
  places.forEach(({ letter, x, y }, i) => {
    pen.fillStyle = PARTY_COLORS[i % PARTY_COLORS.length]
    pen.fillText(letter, x, y)
  })
}

export default function drawMovie(pen, { width, height, time, bass, levels, color, cover, name }) {
  drawRays(pen, width, height, time, color)
  drawBars(pen, width, height, levels)
  drawNotes(pen, width, height, time, bass)

  const size = Math.min(height * 0.56, width * 0.62)
  const sceneTime = time % SCENE_SECONDS
  const entrance = Math.min(1, 0.6 + sceneTime * 1.6)
  const isPicture = cover && Math.floor(time / SCENE_SECONDS) % 2 === 0
  pen.save()
  pen.translate(width / 2, height * 0.39)
  pen.scale(entrance * (1 + bass * 0.12), entrance * (1 + bass * 0.12))
  if (isPicture) drawPicture(pen, cover, size, time)
  else drawRecord(pen, cover, size, time, color)
  pen.restore()

  drawName(pen, name, width, height, time, bass)
}
