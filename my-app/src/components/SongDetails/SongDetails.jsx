import { useEffect } from 'react'
import yochananUriLogo from '../../assets/yochanan-uri-logo.png'
import splitTitle from '../../utils/splitTitle.js'
import { CloseIcon } from '../icons/Icons.jsx'
import Lyrics from './Lyrics.jsx'
import MovieTab from './MovieTab.jsx'
import SheetMusic from './SheetMusic.jsx'
import './SongDetails.css'

export default function SongDetails({ song, section, playing, audioRefs, onToggle, onError, onClose, onChangeSection }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  const { artist, name } = splitTitle(song.title)

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className={`song-dialog ${song.color}`} role="dialog" aria-modal="true" aria-labelledby="dialog-title">
        <header className="dialog-header">
          <div>
            {artist && <p>{artist}</p>}
            <h2 id="dialog-title" dir="auto">{name}</h2>
          </div>
          <button className="round-button" type="button" onClick={onClose} aria-label="סגירה" autoFocus>
            <CloseIcon />
          </button>
        </header>
        <div className="detail-tabs" role="tablist" aria-label="פרטי השיר">
          <button type="button" role="tab" aria-selected={section === 'lyrics'} onClick={() => onChangeSection('lyrics')}>
            מילים
          </button>
          <button type="button" role="tab" aria-label="סרט" aria-selected={section === 'movie'} onClick={() => onChangeSection('movie')}>
            <img src={yochananUriLogo} alt="" width="460" height="434" />
          </button>
          <button type="button" role="tab" aria-selected={section === 'sheet'} onClick={() => onChangeSection('sheet')}>
            תווים
          </button>
        </div>
        <div className="detail-content" role="tabpanel" tabIndex={0}>
          {section === 'lyrics' && <Lyrics song={song} />}
          {section === 'movie' && (
            <MovieTab song={song} playing={playing} audioRefs={audioRefs} onToggle={onToggle} onError={onError} />
          )}
          {section === 'sheet' && <SheetMusic song={song} />}
        </div>
      </section>
    </div>
  )
}
