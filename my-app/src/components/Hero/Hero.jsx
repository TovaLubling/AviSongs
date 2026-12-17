import useConcert from '../../hooks/useConcert.js'
import splitTitle from '../../utils/splitTitle.js'
import Confetti from './Confetti.jsx'
import HeroButtons from './HeroButtons.jsx'
import HeroMedia from './HeroMedia.jsx'
import LightShow from './LightShow.jsx'
import './Hero.css'

const WELCOME = { name: 'שירים שאוהבים לשמוע שוב', artist: '' }

function tiltCover(event) {
  const box = event.currentTarget.getBoundingClientRect()
  event.currentTarget.style.setProperty('--tilt-x', ((event.clientX - box.left) / box.width - 0.5).toFixed(3))
  event.currentTarget.style.setProperty('--tilt-y', ((event.clientY - box.top) / box.height - 0.5).toFixed(3))
}

export default function Hero({ currentSong, playingSong, audioRefs, canShuffle, onToggleSong, onShuffle, onError }) {
  const { concert, stageRef, startConcert, endConcert } = useConcert()
  const { name, artist } = currentSong ? splitTitle(currentSong.title) : WELCOME
  const className = ['hero', concert && 'concert', !currentSong && 'idle'].filter(Boolean).join(' ')

  function toggleConcert() {
    if (concert) {
      endConcert()
      return
    }
    if (!playingSong) {
      if (currentSong) onToggleSong(currentSong)
      else onShuffle()
    }
    startConcert()
  }

  return (
    <section className={className} aria-labelledby="hero-title" ref={stageRef} onPointerMove={tiltCover}>
      {currentSong?.cover && <img className="hero-backdrop" key={currentSong.id} src={currentSong.cover} alt="" />}
      <div className="wrap">
        <div>
          {playingSong && <p className="hero-status">מתנגן עכשיו</p>}
          <h1 id="hero-title" dir="auto" key={currentSong?.id}>{name}</h1>
          {artist && <p className="hero-artist">{artist}</p>}
          <HeroButtons
            hasSong={Boolean(currentSong)}
            playing={Boolean(playingSong)}
            concert={concert}
            canShuffle={canShuffle}
            onToggle={() => onToggleSong(currentSong)}
            onShuffle={onShuffle}
            onToggleConcert={toggleConcert}
          />
        </div>
        <HeroMedia currentSong={currentSong} playingSong={playingSong} audioRefs={audioRefs} onError={onError} />
      </div>
      <LightShow />
      {concert && <Confetti />}
    </section>
  )
}
