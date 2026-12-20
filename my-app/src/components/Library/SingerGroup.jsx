import './SingerGroup.css'

export default function SingerGroup({ name, count, children }) {
  return (
    <section className="singer-group" aria-label={name} hidden={count === 0}>
      <h3 className="singer-name" dir="auto">{name} <span>{count}</span></h3>
      <div className="song-grid">{children}</div>
    </section>
  )
}
