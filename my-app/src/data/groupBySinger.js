import splitTitle from '../utils/splitTitle.js'

// זמרים ששייכים לקבוצה בשם אחר.
const GROUP_NAMES = {
  'ילדי TYH': 'תנקיו השם',
  'TYH Nation': 'תנקיו השם',
  'מנדי וורטש': 'תנקיו השם',
}
const OTHERS = 'עוד זמרים'

// כל שיר נכנס לבד לקבוצה של הזמר שכתוב ראשון בשם השיר.
// כדי לבחור זמר אחר מוסיפים לשיר singer בקובץ songs.js.
// זמר שיש לו רק שיר אחד מופיע בסוף, ב"עוד זמרים".
export default function groupBySinger(songs) {
  const artistOf = (song) => song.singer ?? splitTitle(song.title).artist
  const knownNames = [...new Set([...Object.keys(GROUP_NAMES), ...songs.map(artistOf)])]
    .filter(Boolean)
    .sort((a, b) => a.length - b.length)

  const groups = new Map()
  for (const song of songs) {
    const artist = artistOf(song)
    // "שמוליק סוכות ואהרלה נחשוני" שייך לקבוצה של "שמוליק סוכות".
    const singer = knownNames.find((name) => artist === name || artist.startsWith(`${name} `)) ?? ''
    const groupName = GROUP_NAMES[singer] ?? singer
    groups.set(groupName, [...(groups.get(groupName) ?? []), { ...song, group: groupName }])
  }

  const entries = [...groups].map(([name, groupSongs]) => ({ name, songs: groupSongs }))
  const isOwnGroup = (group) => group.name && group.songs.length > 1
  const singers = entries.filter(isOwnGroup).sort((a, b) => b.songs.length - a.songs.length)
  const others = entries.filter((group) => !isOwnGroup(group)).flatMap((group) => group.songs)
  return others.length > 0 ? [...singers, { name: OTHERS, songs: others }] : singers
}
