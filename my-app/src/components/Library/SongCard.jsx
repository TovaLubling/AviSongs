import splitTitle from '../../utils/splitTitle.js'
import { HeartIcon, PictureIcon, PlayPauseIcon } from '../icons/Icons.jsx'
import './SongCard.css'

export default function SongCard({ song, hidden, playing, favorite, audioEvents, onToggle, onToggleFavorite, onOpenDetails }) {
  const { artist, name } = splitTitle(song.title)

  return (
    <article className={`song-card ${song.color} ${playing ? 'is-playing' : ''}`} hidden={hidden}>
      <div className="card-art">
        {song.cover
          ? <img className="sleeve-cover" src={song.cover} alt="" loading="lazy" />
          : <span className="sleeve-title" aria-hidden="true">{name}</span>}
        <button
          className="play-button"
          type="button"
          onClick={() => onToggle(song)}
          aria-label={playing ? `השהיה: ${song.title}` : `ניגון: ${song.title}`}
        >
          <PlayPauseIcon playing={playing} />
        </button>
      </div>
      <div className="card-info">
        <div className="card-title">
          <h3 dir="auto">{name}</h3>
          {artist && <p>{artist}</p>}
        </div>
        <button
          className="favorite-button"
          type="button"
          onClick={() => onToggleFavorite(song.id)}
          aria-label={`מועדפים: ${song.title}`}
          aria-pressed={favorite}
        >
          <HeartIcon />
        </button>
        <div className="card-actions">
          <button type="button" onClick={() => onOpenDetails(song, 'lyrics')}>מילים</button>
          <button className="background-button" type="button" onClick={() => onOpenDetails(song, 'background')}><PictureIcon />רקע</button>
          <button type="button" onClick={() => onOpenDetails(song, 'sheet')}>תווים</button>
        </div>
      </div>
      <audio
        preload="none"
        src={song.audio}
        ref={(element) => { audioEvents.register(song, element) }}
        onPlay={() => audioEvents.play(song)}
        onPause={() => audioEvents.pause(song)}
        onEnded={() => audioEvents.ended(song)}
        onError={() => audioEvents.error(song)}
      />
    </article>
  )
}
