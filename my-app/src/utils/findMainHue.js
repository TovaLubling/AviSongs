// הגוון הבולט ביותר בתמונה, או null אם היא כמעט חסרת צבע.
export default function findMainHue(image) {
  const size = 40
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const pen = canvas.getContext('2d', { willReadFrequently: true })
  pen.drawImage(image, 0, 0, size, size)
  const { data } = pen.getImageData(0, 0, size, size)
  const weights = new Array(24).fill(0)
  for (let i = 0; i < data.length; i += 4) {
    const [red, green, blue] = [data[i], data[i + 1], data[i + 2]]
    const high = Math.max(red, green, blue)
    const range = high - Math.min(red, green, blue)
    if (range < 50) continue
    let hue = high === red ? (green - blue) / range : high === green ? 2 + (blue - red) / range : 4 + (red - green) / range
    hue = (hue * 60 + 360) % 360
    weights[Math.floor(hue / 15) % 24] += (range / high) * range
  }
  const best = Math.max(...weights)
  return best > 4000 ? weights.indexOf(best) * 15 + 7 : null
}
