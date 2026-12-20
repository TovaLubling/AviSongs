import EmptyLibrary from './EmptyLibrary.jsx'
import LibraryFilters from './LibraryFilters.jsx'
import SongCard from './SongCard.jsx'
import './Library.css'

export default function Library({ songs, filter, favorites, playingSong, playbackError, audioEvents, onToggleSong, onToggleFavorite, onOpenDetails }) {
  const { filteredSongs, favoritesOnly, setFavoritesOnly, setSearch } = filter
  const favoriteCount = songs.filter((song) => favorites.has(song.id)).length
  const visibleSongIds = new Set(filteredSongs.map((song) => song.id))
  const isEmpty = filteredSongs.length === 0

  return (
    <section className="library wrap" aria-labelledby="songs-title">
      <div className="library-head">
        <h2 id="songs-title">כל השירים</h2>
        <LibraryFilters
          songCount={songs.length}
          favoriteCount={favoriteCount}
          favoritesOnly={favoritesOnly}
          onChange={setFavoritesOnly}
        />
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
            favorite={favorites.has(song.id)}
            audioEvents={audioEvents}
            onToggle={onToggleSong}
            onToggleFavorite={onToggleFavorite}
            onOpenDetails={onOpenDetails}
          />
        ))}
      </div>

      {isEmpty && (
        <EmptyLibrary
          hasNoFavorites={favoritesOnly && favoriteCount === 0}
          onShowAll={() => setFavoritesOnly(false)}
          onClearSearch={() => setSearch('')}
        />
      )}
    </section>
  )
}
