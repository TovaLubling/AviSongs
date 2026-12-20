import EmptyLibrary from './EmptyLibrary.jsx'
import LibraryFilters from './LibraryFilters.jsx'
import SingerGroup from './SingerGroup.jsx'
import SongCard from './SongCard.jsx'
import './Library.css'

export default function Library({ songGroups, filter, favorites, playingSong, playbackError, audioEvents, onToggleSong, onToggleFavorite, onOpenDetails }) {
  const { filteredSongs, favoritesOnly, setFavoritesOnly, setSearch } = filter
  const visibleSongIds = new Set(filteredSongs.map((song) => song.id))
  const songCount = songGroups.reduce((sum, group) => sum + group.songs.length, 0)
  const isEmpty = filteredSongs.length === 0

  return (
    <section className="library wrap" aria-labelledby="songs-title">
      <div className="library-head">
        <h2 id="songs-title">כל השירים</h2>
        <LibraryFilters
          songCount={songCount}
          favoriteCount={favorites.size}
          favoritesOnly={favoritesOnly}
          onChange={setFavoritesOnly}
        />
      </div>

      {playbackError && <p className="playback-error" role="alert">{playbackError}</p>}

      {/* כל הכרטיסים נשארים בדף גם בזמן סינון, כדי שהשיר המתנגן לא ייעצר. */}
      {songGroups.map((group) => (
        <SingerGroup
          key={group.name}
          name={group.name}
          count={group.songs.filter((song) => visibleSongIds.has(song.id)).length}
        >
          {group.songs.map((song) => (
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
        </SingerGroup>
      ))}

      {isEmpty && (
        <EmptyLibrary
          hasNoFavorites={favoritesOnly && favorites.size === 0}
          onShowAll={() => setFavoritesOnly(false)}
          onClearSearch={() => setSearch('')}
        />
      )}
    </section>
  )
}
