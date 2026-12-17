import { MusicNoteIcon } from '../icons/Icons.jsx'

export default function SheetMusic({ song }) {
  const file = song.sheet
  if (!file) {
    return (
      <div className="detail-empty">
        <MusicNoteIcon />
        <p>התווים עדיין לא נוספו לאתר.</p>
      </div>
    )
  }

  return (
    <div className="sheet-music">
      <a href={file.url} target="_blank" rel="noreferrer">פתיחת התווים במסך מלא</a>
      {file.isPdf
        ? <iframe src={file.url} title={`תווים: ${song.title}`} />
        : <img src={file.url} alt={`תווים: ${song.title}`} />}
    </div>
  )
}
