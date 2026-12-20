const COLORS = ['peach', 'blue', 'mint', 'lilac', 'lemon', 'rose', 'aqua', 'lime', 'violet']

// עד 5 שירים בשורה, ולכן 6 השירים הקודמים הם כל השכנים האפשריים: מימין, מלמעלה ובאלכסון.
const NEIGHBORS = 6

// שומר על הצבע של כל שיר, ומחליף אותו רק אם לשיר שכן יש אותו צבע.
export default function separateColors(songs) {
  const used = []
  return songs.map((song) => {
    const neighbors = used.slice(-NEIGHBORS)
    const color = neighbors.includes(song.color)
      ? COLORS.filter((name) => !neighbors.includes(name))
        .sort((a, b) => used.lastIndexOf(a) - used.lastIndexOf(b))[0]
      : song.color
    used.push(color)
    return { ...song, color }
  })
}
