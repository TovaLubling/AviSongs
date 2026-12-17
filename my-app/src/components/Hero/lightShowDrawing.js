const BAR_COUNT = 96
const BEAM_COUNT = 8
const SPARK_COUNT = 60

export function drawBeams(pen, width, height, time, bass, color) {
  pen.globalCompositeOperation = 'lighter'
  for (let i = 0; i < BEAM_COUNT; i += 1) {
    const x = ((i + 0.5) / BEAM_COUNT) * width
    const lean = Math.sin(time / 2300 + i * 1.7) * width * 0.2
    const spread = width * 0.06
    const light = pen.createLinearGradient(x, 0, x + lean, height)
    light.addColorStop(0, i % 2 ? `hsl(${i * 45} 95% 70%)` : color)
    light.addColorStop(1, 'transparent')
    pen.globalAlpha = 0.1 + bass * 0.24
    pen.fillStyle = light
    pen.beginPath()
    pen.moveTo(x - 4, 0)
    pen.lineTo(x + 4, 0)
    pen.lineTo(x + lean + spread, height)
    pen.lineTo(x + lean - spread, height)
    pen.fill()
  }
}

export function drawSparks(pen, width, height, time, bass, color) {
  for (let i = 0; i < SPARK_COUNT; i += 1) {
    const seed = (i * 0.618) % 1
    const speed = 0.00004 + ((i * 0.377) % 1) * 0.00007
    const progress = (time * speed + seed) % 1
    const x = ((i * 0.271) % 1) * width + Math.sin(time / 1400 + i) * 22
    pen.globalAlpha = Math.sin(progress * Math.PI) * (0.35 + bass * 0.6)
    pen.fillStyle = i % 3 ? color : '#ffffff'
    pen.beginPath()
    pen.arc(x, height * (1 - progress), (1.2 + seed * 2.6) * (1 + bass), 0, Math.PI * 2)
    pen.fill()
  }
}

export function drawBars(pen, width, height, levels) {
  pen.globalCompositeOperation = 'source-over'
  pen.globalAlpha = 1
  const step = width / BAR_COUNT
  const tallest = Math.min(height * 0.2, width * 0.12)
  for (let i = 0; i < BAR_COUNT; i += 1) {
    const fromCenter = Math.abs(i - (BAR_COUNT - 1) / 2)
    const level = levels ? levels[2 + Math.floor(fromCenter * 2.2)] / 255 : 0
    const bar = Math.max(4, level * tallest)
    pen.fillStyle = `hsl(${(i / BAR_COUNT) * 360} 92% 64%)`
    pen.fillRect(i * step + step * 0.2, height - bar, step * 0.6, bar)
  }
}
