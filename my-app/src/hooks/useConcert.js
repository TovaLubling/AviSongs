import { useEffect, useRef, useState } from 'react'

// מצב הופעה: האזור המרכזי במסך מלא. מחזיר ref לאזור הזה.
export default function useConcert() {
  const [concert, setConcert] = useState(false)
  const stageRef = useRef(null)

  useEffect(() => {
    function handleFullscreenChange() {
      if (!document.fullscreenElement) setConcert(false)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  function startConcert() {
    setConcert(true)
    // בדפדפן בלי מסך מלא ההופעה מוצגת בתוך הדף.
    if (stageRef.current.requestFullscreen) {
      stageRef.current.requestFullscreen().catch(() => stageRef.current.scrollIntoView())
    } else {
      stageRef.current.scrollIntoView()
    }
  }

  function endConcert() {
    if (document.fullscreenElement) document.exitFullscreen()
    setConcert(false)
  }

  return { concert, stageRef, startConcert, endConcert }
}
