import { MusicNoteIcon, PlayPauseIcon, ShuffleIcon } from '../icons/Icons.jsx'
import './HeroButtons.css'

export default function HeroButtons({ hasSong, playing, concert, canShuffle, onToggle, onShuffle, onToggleConcert }) {
  return (
    <div className="hero-buttons">
      {hasSong && (
        <button className="button primary" type="button" onClick={onToggle}>
          <PlayPauseIcon playing={playing} />
          {playing ? 'השהיה' : 'ניגון'}
        </button>
      )}
      <button className="button" type="button" onClick={onShuffle} disabled={!canShuffle}>
        <ShuffleIcon />
        הפתיעו אותי
      </button>
      <button className="button" type="button" aria-pressed={concert} onClick={onToggleConcert}>
        <MusicNoteIcon />
        {concert ? 'סיום ההופעה' : 'מצב הופעה'}
      </button>
    </div>
  )
}
