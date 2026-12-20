import splitTitle from '../utils/splitTitle.js'

// השירים של הזמר הזה מופיעים ראשונים.
const FIRST_SINGER = 'יוחנן אורי'

// זמרים ששייכים להרכב בשם אחר. אפשר לחפש גם לפי שם ההרכב.
const GROUP_NAMES = {
  'ילדי TYH': 'תנקיו השם',
  'TYH Nation': 'תנקיו השם',
  'מנדי וורטש': 'תנקיו השם',
}

// מסדר את השירים ברשימה אחת מעורבבת: השירים של כל זמר מפוזרים לאורך הרשימה.
// הסדר קבוע ולא אקראי, כדי שלא ישתנה בכל כניסה לאתר.
// הזמר הוא מי שכתוב ראשון בשם השיר, או singer אם הוא מוגדר בקובץ songs.js.
export default function mixSongs(songs) {
  const artistOf = (song) => song.singer ?? splitTitle(song.title).artist
  const knownNames = [...new Set([...Object.keys(GROUP_NAMES), ...songs.map(artistOf)])]
    .filter(Boolean)
    .sort((a, b) => a.length - b.length)

  const bySinger = new Map()
  for (const song of songs) {
    const artist = artistOf(song)
    // "שמוליק סוכות ואהרלה נחשוני" נחשב שיר של "שמוליק סוכות".
    const singer = knownNames.find((name) => artist === name || artist.startsWith(`${name} `)) ?? ''
    const group = GROUP_NAMES[singer] ?? singer
    const key = group || song.id
    bySinger.set(key, [...(bySinger.get(key) ?? []), { ...song, group }])
  }

  const first = bySinger.get(FIRST_SINGER) ?? []
  bySinger.delete(FIRST_SINGER)
  const mixed = [...bySinger.values()]
    .flatMap((singerSongs, singerIndex) => {
      const start = (singerIndex * 0.618) % 1
      return singerSongs.map((song, i) => ({ song, place: (i + start) / singerSongs.length }))
    })
    .sort((a, b) => a.place - b.place)
    .map(({ song }) => song)
  return [...first, ...mixed]
}
