import { useState } from 'react'
import Footer from './components/Footer/Footer.jsx'
import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import Library from './components/Library/Library.jsx'
import PlayerBar from './components/PlayerBar/PlayerBar.jsx'
import SongDetails from './components/SongDetails/SongDetails.jsx'
import songs from './data/songs.js'
import useCoverColors from './hooks/useCoverColors.js'
import usePlayer from './hooks/usePlayer.js'
import useSongFilter from './hooks/useSongFilter.js'

export default function App() {
  const filter = useSongFilter(songs)
  const {
    audioRefs, audioEvents, currentSong, playingSong, playbackError, setPlaybackError,
    toggleSong, skipSong, seekCurrentSong, playRandomSong,
  } = usePlayer(songs)
  const coverColors = useCoverColors(currentSong?.cover)
  const [details, setDetails] = useState(null)

  function openDetails(song, section) {
    setDetails({ song, section })
    // לחיצה על הסמל פותחת את הסרט וגם מתחילה לנגן.
    if (section === 'movie' && playingSong?.id !== song.id) toggleSong(song)
  }

  return (
    <div className={currentSong ? 'site has-player' : 'site'} dir="rtl" style={coverColors}>
      <Header search={filter.search} onSearch={filter.setSearch} />

      <main>
        <Hero
          currentSong={currentSong}
          playingSong={playingSong}
          audioRefs={audioRefs}
          canShuffle={filter.filteredSongs.length > 0}
          onToggleSong={toggleSong}
          onShuffle={() => playRandomSong(filter.filteredSongs)}
          onError={setPlaybackError}
        />
        <Library
          songs={songs}
          filter={filter}
          playingSong={playingSong}
          playbackError={playbackError}
          audioRefs={audioRefs}
          audioEvents={audioEvents}
          onToggleSong={toggleSong}
          onOpenDetails={openDetails}
          onError={setPlaybackError}
        />
      </main>

      <Footer />

      {currentSong && (
        <PlayerBar
          key={currentSong.id}
          song={currentSong}
          playing={playingSong?.id === currentSong.id}
          audioRefs={audioRefs}
          onToggle={() => toggleSong(currentSong)}
          onSkip={skipSong}
          onSeek={seekCurrentSong}
        />
      )}

      {details && (
        <SongDetails
          song={details.song}
          section={details.section}
          playing={playingSong?.id === details.song.id}
          audioRefs={audioRefs}
          onToggle={() => toggleSong(details.song)}
          onError={setPlaybackError}
          onClose={() => setDetails(null)}
          onChangeSection={(section) => setDetails({ ...details, section })}
        />
      )}
    </div>
  )
}
