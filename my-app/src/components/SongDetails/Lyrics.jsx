import { MusicNoteIcon } from '../icons/Icons.jsx'

export default function Lyrics({ song }) {
  if (song.lyrics) return <div className="lyrics-text">{song.lyrics}</div>
  return (
    <div className="detail-empty">
      <MusicNoteIcon />
      <p>המילים עדיין לא נוספו לאתר.</p>
    </div>
  )
}
