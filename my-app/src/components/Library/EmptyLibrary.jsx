import { MusicNoteIcon } from '../icons/Icons.jsx'
import './EmptyLibrary.css'

export default function EmptyLibrary({ onClearSearch }) {
  return (
    <div className="empty-library">
      <MusicNoteIcon />
      <h3>לא מצאנו את השיר</h3>
      <p>נסו לחפש בשם אחר או לנקות את החיפוש.</p>
      <button type="button" onClick={onClearSearch}>ניקוי החיפוש</button>
    </div>
  )
}
