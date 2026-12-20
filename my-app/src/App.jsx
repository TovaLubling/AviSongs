import { useState } from 'react'
import Footer from './components/Footer/Footer.jsx'
import Header from './components/Header/Header.jsx'
import Hero from './components/Hero/Hero.jsx'
import Library from './components/Library/Library.jsx'
import PlayerBar from './components/PlayerBar/PlayerBar.jsx'
import SongDetails from './components/SongDetails/SongDetails.jsx'
import songs, { songGroups } from './data/songs.js'
import useCoverColors from './hooks/useCoverColors.js'
import useFavorites from './hooks/useFavorites.js'
import usePlayer from './hooks/usePlayer.js'
import useSongFilter from './hooks/useSongFilter.js'

export default function App() {
  const { favorites, toggleFavorite } = useFavorites()
  const filter = useSongFilter(songs, favorites)
  const {
    audioRefs, audioEvents, currentSong, playingSong, playbackError, setPlaybackError,
    toggleSong, skipSong, seekCurrentSong, playRandomSong,
  } = usePlayer(songs)
  const coverColors = useCoverColors(currentSong?.cover)
  const [details, setDetails] = useState(null)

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
          songGroups={songGroups}
          filter={filter}
          favorites={favorites}
          playingSong={playingSong}
          playbackError={playbackError}
          audioEvents={audioEvents}
          onToggleSong={toggleSong}
          onToggleFavorite={toggleFavorite}
          onOpenDetails={(song, section) => setDetails({ song, section })}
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
          onClose={() => setDetails(null)}
          onChangeSection={(section) => setDetails({ ...details, section })}
        />
      )}
    </div>
  )
}
