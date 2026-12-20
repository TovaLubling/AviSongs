import { useRef } from 'react'
import splitTitle from '../../utils/splitTitle.js'
import { PlayPauseIcon } from '../icons/Icons.jsx'
import SongMovie from '../SongMovie/SongMovie.jsx'
import './MovieTab.css'

// הסרט של השיר. בהשהיה מוצגת התמונה, ואם אין תמונה - שם השיר על הצבע שלו.
export default function MovieTab({ song, playing, audioRefs, onToggle, onError }) {
  const screenRef = useRef(null)
  const { name } = splitTitle(song.title)

  function openFullscreen() {
    screenRef.current.requestFullscreen().catch(() => {})
  }

  return (
    <>
      <div className="movie-screen" ref={screenRef}>
        {song.cover && <img className="movie-blur" src={song.cover} alt="" />}
        {song.cover
          ? <img className="movie-picture" src={song.cover} alt="" />
          : <strong dir="auto">{name}</strong>}
        {playing && <SongMovie song={song} audioRefs={audioRefs} onError={onError} />}
      </div>
      <div className="movie-buttons">
        <button type="button" onClick={onToggle}>
          <PlayPauseIcon playing={playing} />
          {playing ? 'השהיה' : 'ניגון הסרט'}
        </button>
        {document.fullscreenEnabled && <button type="button" onClick={openFullscreen}>מסך מלא</button>}
      </div>
    </>
  )
}
