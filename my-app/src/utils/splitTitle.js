// שם בסגנון "אמן - שיר" מוצג בשתי שורות נפרדות.
export default function splitTitle(title) {
  const index = title.indexOf(' - ')
  if (index === -1) return { artist: '', name: title }
  return { artist: title.slice(0, index), name: title.slice(index + 3) }
}
