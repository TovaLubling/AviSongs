import { useEffect, useRef } from 'react'
import { readLevels } from '../../utils/audioAnalyser.js'
import { drawBars, drawBeams, drawSparks } from './lightShowDrawing.js'
import './LightShow.css'

// אורות הבמה, הניצוצות ופסי הקול. העוצמה נלקחת מהמוזיקה שמתנגנת.
export default function LightShow() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const pen = canvas.getContext('2d')
    const site = canvas.closest('.site')
    const pulsing = [site.querySelector('.hero'), site.querySelector('.brand')]
    let bass = 0
    let frame = 0

    const draw = (time, levels) => {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      if (canvas.width !== Math.round(width) || canvas.height !== Math.round(height)) {
        canvas.width = Math.round(width)
        canvas.height = Math.round(height)
      }
      const color = getComputedStyle(canvas).color
      pen.clearRect(0, 0, width, height)
      drawBeams(pen, width, height, time, bass, color)
      drawSparks(pen, width, height, time, bass, color)
      drawBars(pen, width, height, levels)
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw(0, null)
      return
    }

    let lastDraw = 0
    const tick = (time) => {
      frame = requestAnimationFrame(tick)
      // 30 תמונות בשנייה מספיקות, וקלות גם למחשב חלש. מחוץ למסך לא מציירים.
      if (time - lastDraw < 30 || canvas.getBoundingClientRect().bottom < 0) return
      lastDraw = time
      const levels = readLevels()
      const loudness = levels ? (levels[1] + levels[2] + levels[3] + levels[4]) / 1020 : 0
      // החלקה, כדי שהאור יתעצם בנעימות ולא יהבהב.
      bass += (loudness - bass) * 0.16
      pulsing.forEach((element) => element.style.setProperty('--bass', bass.toFixed(3)))
      draw(time, levels)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return <canvas className="light-show" ref={canvasRef} aria-hidden="true" />
}
