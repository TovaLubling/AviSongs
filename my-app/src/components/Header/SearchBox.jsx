import { CloseIcon, SearchIcon } from '../icons/Icons.jsx'
import './SearchBox.css'

export default function SearchBox({ value, onChange }) {
  return (
    <div className="search-box">
      <SearchIcon />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="איזה שיר מחפשים?"
        aria-label="חיפוש שירים"
      />
      {value && (
        <button type="button" onClick={() => onChange('')} aria-label="ניקוי החיפוש"><CloseIcon /></button>
      )}
    </div>
  )
}
