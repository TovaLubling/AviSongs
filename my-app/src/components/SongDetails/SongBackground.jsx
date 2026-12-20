import { useRef } from 'react'
import splitTitle from '../../utils/splitTitle.js'
import './SongBackground.css'

// הרקע של השיר: הקליפ אם יש, אחרת התמונה, ואם אין תמונה - שם השיר על הצבע שלו.
export default function SongBackground({ song }) {
  const backgroundRef = useRef(null)
  const { name } = splitTitle(song.title)

  function openFullscreen() {
    backgroundRef.current.requestFullscreen().catch(() => {})
  }

  return (
    <>
      <div className="song-background" ref={backgroundRef}>
        {song.cover && <img className="background-blur" src={song.cover} alt="" />}
        {song.video
          ? <video src={song.video} poster={song.cover} autoPlay muted loop playsInline />
          : song.cover
            ? <img className="background-picture" src={song.cover} alt={`רקע: ${song.title}`} />
            : <strong dir="auto">{name}</strong>}
      </div>
      {document.fullscreenEnabled && (
        <button className="background-fullscreen" type="button" onClick={openFullscreen}>
          הצגת הרקע במסך מלא
        </button>
      )}
    </>
  )
}
