import './LibraryFilters.css'

export default function LibraryFilters({ songCount, favoriteCount, favoritesOnly, onChange }) {
  return (
    <div className="library-filters" role="group" aria-label="סינון שירים">
      <button type="button" aria-pressed={!favoritesOnly} onClick={() => onChange(false)}>
        הכול <span>{songCount}</span>
      </button>
      <button type="button" aria-pressed={favoritesOnly} onClick={() => onChange(true)}>
        מועדפים <span>{favoriteCount}</span>
      </button>
    </div>
  )
}
