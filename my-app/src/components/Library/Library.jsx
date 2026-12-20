import EmptyLibrary from './EmptyLibrary.jsx'
import SongCard from './SongCard.jsx'
import './Library.css'

export default function Library({ songs, filter, playingSong, playbackError, audioRefs, audioEvents, onToggleSong, onOpenDetails, onError }) {
  const { filteredSongs, setSearch } = filter
  const visibleSongIds = new Set(filteredSongs.map((song) => song.id))
  const isEmpty = filteredSongs.length === 0

  return (
    <section className="library wrap" aria-labelledby="songs-title">
      <div className="library-head">
        <h2 id="songs-title">כל השירים</h2>
        <p>לחצו על הסמל שבשיר כדי לראות את הסרט שלו.</p>
      </div>

      {playbackError && <p className="playback-error" role="alert">{playbackError}</p>}

      {/* כל הכרטיסים נשארים בדף גם בזמן סינון, כדי שהשיר המתנגן לא ייעצר. */}
      <div className="song-grid" hidden={isEmpty}>
        {songs.map((song) => (
          <SongCard
            key={song.id}
            song={song}
            hidden={!visibleSongIds.has(song.id)}
            playing={playingSong?.id === song.id}
            audioRefs={audioRefs}
            audioEvents={audioEvents}
            onToggle={onToggleSong}
            onOpenDetails={onOpenDetails}
            onError={onError}
          />
        ))}
      </div>

      {isEmpty && <EmptyLibrary onClearSearch={() => setSearch('')} />}
    </section>
  )
}
