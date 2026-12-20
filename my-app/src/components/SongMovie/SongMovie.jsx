import useVideoSync from '../../hooks/useVideoSync.js'
import DrawnMovie from './DrawnMovie.jsx'
import './SongMovie.css'

// הסרט של השיר שמתנגן: הקליפ שלו, ואם אין קליפ, סרט מצויר.
export default function SongMovie({ song, audioRefs, onError }) {
  const videoRef = useVideoSync(song.video ? song : null, audioRefs, onError)

  return (
    <div className="song-movie">
      {song.video
        ? <video ref={videoRef} src={song.video} muted playsInline aria-label={`סרט: ${song.title}`} />
        : <DrawnMovie song={song} audioRefs={audioRefs} />}
    </div>
  )
}
