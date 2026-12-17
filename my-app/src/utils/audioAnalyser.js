// מחבר את נגני השמע למנתח תדרים, כדי שהאפקטים יזוזו לפי המוזיקה.
let context = null
let analyser = null
let levels = null
const connected = new WeakSet()

// חייב לרוץ מתוך לחיצה של המשתמש, אחרת הדפדפן חוסם את הקול.
export function connectAudio(element) {
  try {
    if (!context) {
      context = new AudioContext()
      analyser = context.createAnalyser()
      analyser.fftSize = 512
      analyser.smoothingTimeConstant = 0.78
      analyser.connect(context.destination)
      levels = new Uint8Array(analyser.frequencyBinCount)
    }
    if (!connected.has(element)) {
      context.createMediaElementSource(element).connect(analyser)
      connected.add(element)
    }
    if (context.state !== 'running') context.resume().catch(() => {})
  } catch (error) {
    console.warn('Audio effects are unavailable.', error)
  }
}

// עוצמות התדרים ברגע זה (0 עד 255), או null אם עדיין לא נוגן שיר.
export function readLevels() {
  if (!analyser) return null
  analyser.getByteFrequencyData(levels)
  return levels
}
