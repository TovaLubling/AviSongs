// קובץ בשם המזהה של השיר מופיע באתר מעצמו:
// covers/tramp.jpg (תמונה), video/tramp.mp4 (קליפ), sheets/tramp.pdf (תווים).
const audios = import.meta.glob('../songs/*.mp3', { eager: true, import: 'default', query: '?url' })
const covers = import.meta.glob('../covers/*.{jpg,jpeg,png,webp}', { eager: true, import: 'default', query: '?url' })
const videos = import.meta.glob('../video/*.mp4', { eager: true, import: 'default', query: '?url' })
const sheets = import.meta.glob('../sheets/*.{pdf,png,jpg,jpeg}', { eager: true, import: 'default', query: '?url' })

function findPath(files, name) {
  return Object.keys(files).find((path) => path.replace(/^.*\/|\.[^.]+$/g, '') === name)
}

export function findAudio(fileName) {
  return audios[`../songs/${fileName}`]
}

export function findCover(songId) {
  return covers[findPath(covers, songId)]
}

export function findVideo(name) {
  return videos[findPath(videos, name)]
}

export function findSheet(songId) {
  const path = findPath(sheets, songId)
  return path ? { url: sheets[path], isPdf: path.endsWith('.pdf') } : null
}
