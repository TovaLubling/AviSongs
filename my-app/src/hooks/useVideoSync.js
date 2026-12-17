import { useEffect, useRef } from 'react'

// מצמיד את הקליפ (המושתק) לשיר שמתנגן. מחזיר ref לאלמנט הווידאו.
export default function useVideoSync(song, audioRefs, onError) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (!song || !videoRef.current) return
    const video = videoRef.current
    const audio = audioRefs.current[song.id]
    if (!audio) return

    const syncVideo = () => {
      video.currentTime = audio.currentTime
      video.play().catch((error) => {
        if (error.name === 'AbortError') return
        console.error('Could not play the song video.', error)
        onError('לא הצלחנו להפעיל את הקליפ. אפשר ללחוץ על כפתור ההפעלה בסרטון.')
      })
    }
    const syncAfterSeek = () => {
      if (video.readyState >= HTMLMediaElement.HAVE_METADATA) syncVideo()
    }

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) syncVideo()
    else video.addEventListener('loadedmetadata', syncVideo, { once: true })
    // אם הקליפ והשיר התרחקו זה מזה, מצמידים אותם שוב.
    const correctDrift = () => {
      if (!video.seeking && Math.abs(video.currentTime - audio.currentTime) > 0.3) video.currentTime = audio.currentTime
    }

    audio.addEventListener('seeked', syncAfterSeek)
    audio.addEventListener('timeupdate', correctDrift)

    return () => {
      video.removeEventListener('loadedmetadata', syncVideo)
      audio.removeEventListener('seeked', syncAfterSeek)
      audio.removeEventListener('timeupdate', correctDrift)
    }
  }, [song, audioRefs, onError])

  return videoRef
}
