import { MusicNoteIcon } from '../icons/Icons.jsx'

export default function Lyrics({ song }) {
  if (song.lyrics) return <div className="lyrics-text">{song.lyrics}</div>
  if (song.verse) {
    return (
      <figure className="song-verse">
        <blockquote className="lyrics-text">{song.verse.text}</blockquote>
        <figcaption>{song.verse.source}</figcaption>
      </figure>
    )
  }
  return (
    <div className="detail-empty">
      <MusicNoteIcon />
      <p>המילים עדיין לא נוספו לאתר.</p>
    </div>
  )
}
