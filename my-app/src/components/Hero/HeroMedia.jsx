import useVideoSync from '../../hooks/useVideoSync.js'
import splitTitle from '../../utils/splitTitle.js'
import DrawnMovie from '../SongMovie/DrawnMovie.jsx'
import '../SongMovie/SongMovie.css'
import './HeroMedia.css'

// הקליפ של השיר המתנגן, ואם אין לו קליפ, סרט מצויר. בהשהיה מוצגת התמונה.
export default function HeroMedia({ currentSong, playingSong, audioRefs, onError }) {
  const videoSong = playingSong?.video ? playingSong : null
  const videoRef = useVideoSync(videoSong, audioRefs, onError)

  if (videoSong) {
    return (
      <video
        ref={videoRef}
        className="hero-video"
        src={videoSong.video}
        muted
        playsInline
        controls
        onError={() => onError(`לא ניתן לטעון את הקליפ של ${videoSong.title}.`)}
      >
        הדפדפן שלך אינו תומך בהפעלת וידאו.
      </video>
    )
  }

  if (playingSong) {
    return (
      <div className={`hero-video hero-drawn ${playingSong.color}`}>
        <DrawnMovie song={playingSong} audioRefs={audioRefs} />
      </div>
    )
  }

  if (!currentSong) return null
  return (
    <div className={`hero-art ${currentSong.color}`} key={currentSong.id} aria-hidden="true">
      {currentSong.cover
        ? <img src={currentSong.cover} alt="" />
        : <span className="sleeve-title">{splitTitle(currentSong.title).name}</span>}
    </div>
  )
}
