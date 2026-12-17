import { useEffect, useState } from 'react'
import formatTime from '../../utils/formatTime.js'
import splitTitle from '../../utils/splitTitle.js'
import { PlayPauseIcon, SkipIcon } from '../icons/Icons.jsx'
import './PlayerBar.css'

export default function PlayerBar({ song, playing, audioRefs, onToggle, onSkip, onSeek }) {
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const { artist, name } = splitTitle(song.title)

  useEffect(() => {
    const audio = audioRefs.current[song.id]
    if (!audio) return

    const update = () => {
      setTime(audio.currentTime)
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0)
    }
    const events = ['timeupdate', 'loadedmetadata', 'durationchange', 'seeked']
    events.forEach((type) => audio.addEventListener(type, update))
    update()
    return () => events.forEach((type) => audio.removeEventListener(type, update))
  }, [audioRefs, song.id])

  function seek(event) {
    const nextTime = Number(event.target.value)
    onSeek(nextTime)
    setTime(nextTime)
  }

  return (
    <aside className={`player-bar ${song.color}`} aria-label="נגן">
      <div className="player-song">
        {song.cover
          ? <img className="mini-cover" src={song.cover} alt="" />
          : <span className="mini-record" aria-hidden="true" />}
        <div>
          <strong dir="auto">{name}</strong>
          <span>{artist || (playing ? 'מתנגן עכשיו' : 'בהשהיה')}</span>
        </div>
      </div>
      <div className="player-controls" dir="ltr">
        <button type="button" onClick={() => onSkip(-1)} aria-label="השיר הקודם"><SkipIcon back /></button>
        <button className="player-toggle" type="button" onClick={onToggle} aria-label={playing ? 'השהיה' : 'ניגון'}>
          <PlayPauseIcon playing={playing} />
        </button>
        <button type="button" onClick={() => onSkip(1)} aria-label="השיר הבא"><SkipIcon /></button>
      </div>
      <div className="player-timeline" dir="ltr">
        <span>{formatTime(time)}</span>
        <input
          type="range"
          min="0"
          max={duration || 1}
          step="0.1"
          value={Math.min(time, duration || 1)}
          onChange={seek}
          style={{ '--progress': `${duration ? (time / duration) * 100 : 0}%` }}
          aria-label="מיקום בשיר"
          aria-valuetext={`${formatTime(time)} מתוך ${formatTime(duration)}`}
        />
        <span>{formatTime(duration)}</span>
      </div>
    </aside>
  )
}
