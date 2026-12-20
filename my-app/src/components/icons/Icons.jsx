import './Icons.css'

export function MusicNoteIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 18V5l12-2v13" />
      <circle cx="6" cy="18" r="3" />
      <circle cx="18" cy="16" r="3" />
    </svg>
  )
}

export function PictureIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="m4 18 5.5-5 3.5 3 3-3 5 5" />
    </svg>
  )
}

export function CloseIcon() {
  return <svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m18 6-12 12M6 6l12 12" /></svg>
}

export function HeartIcon() {
  return (
    <svg className="icon heart" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 20.5 4.2 13a5.3 5.3 0 0 1 7.5-7.5l.3.3.3-.3a5.3 5.3 0 0 1 7.5 7.5Z" />
    </svg>
  )
}

export function ShuffleIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
    </svg>
  )
}

export function PlayPauseIcon({ playing }) {
  return (
    <svg className="icon solid" viewBox="0 0 24 24" aria-hidden="true">
      <path d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 3.5v17l14-8.5z'} />
    </svg>
  )
}

export function SkipIcon({ back = false }) {
  return (
    <svg className="icon solid" viewBox="0 0 24 24" aria-hidden="true">
      <path d={back ? 'M19 5v14L8 12zM5 5h2v14H5z' : 'M5 5v14l11-7zM17 5h2v14h-2z'} />
    </svg>
  )
}

export function SearchIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 5 5" />
    </svg>
  )
}
