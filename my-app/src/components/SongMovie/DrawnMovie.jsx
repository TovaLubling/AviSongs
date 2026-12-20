import { useEffect, useRef } from 'react'
import { readLevels } from '../../utils/audioAnalyser.js'
import splitTitle from '../../utils/splitTitle.js'
import drawMovie from './movieDrawing.js'

// סרט מצויר שנוצר בדפדפן מהתמונה, מהשם ומהצבע של השיר, וזז לפי המוזיקה.
export default function DrawnMovie({ song, audioRefs }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const pen = canvas.getContext('2d')
    const color = getComputedStyle(canvas).getPropertyValue('--tile')
    const { name } = splitTitle(song.title)
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cover = null
    let bass = 0
    let frame = 0
    let lastDraw = 0

    const draw = (time, levels) => {
      const scale = Math.min(window.devicePixelRatio, 2)
      const width = Math.round(canvas.clientWidth * scale)
      const height = Math.round(canvas.clientHeight * scale)
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
      }
      drawMovie(pen, { width, height, time, bass, levels, color, cover, name })
    }

    const image = new Image()
    image.onload = () => {
      cover = image
      if (calm) draw(0, null)
    }
    if (song.cover) image.src = song.cover

    if (calm) {
      draw(0, null)
      return () => { image.onload = null }
    }

    const tick = (now) => {
      frame = requestAnimationFrame(tick)
      const box = canvas.getBoundingClientRect()
      // 30 תמונות בשנייה, ורק כשהסרט נראה על המסך.
      if (now - lastDraw < 30 || box.bottom < 0 || box.top > window.innerHeight) return
      lastDraw = now
      const levels = readLevels()
      const loudness = levels ? (levels[1] + levels[2] + levels[3] + levels[4]) / 1020 : 0
      bass += (loudness - bass) * 0.16
      draw(audioRefs.current[song.id]?.currentTime ?? 0, levels)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      image.onload = null
    }
  }, [song, audioRefs])

  return <canvas className="drawn-movie" ref={canvasRef} role="img" aria-label={`סרט: ${song.title}`} />
}
