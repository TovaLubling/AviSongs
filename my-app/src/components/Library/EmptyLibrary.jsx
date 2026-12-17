import { MusicNoteIcon } from '../icons/Icons.jsx'
import './EmptyLibrary.css'

export default function EmptyLibrary({ hasNoFavorites, onShowAll, onClearSearch }) {
  return (
    <div className="empty-library">
      <MusicNoteIcon />
      <h3>{hasNoFavorites ? 'עוד אין כאן מועדפים' : 'לא מצאנו את השיר'}</h3>
      <p>{hasNoFavorites ? 'סמנו לב ליד שיר כדי לשמור אותו כאן.' : 'נסו לחפש בשם אחר או לנקות את החיפוש.'}</p>
      {hasNoFavorites ? (
        <button type="button" onClick={onShowAll}>לכל השירים</button>
      ) : (
        <button type="button" onClick={onClearSearch}>ניקוי החיפוש</button>
      )}
    </div>
  )
}
