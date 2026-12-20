import { useMemo, useState } from 'react'

export default function useSongFilter(songs, favorites) {
  const [search, setSearch] = useState('')
  const [favoritesOnly, setFavoritesOnly] = useState(false)

  const filteredSongs = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return songs.filter((song) => {
      const matchesSearch = `${song.title} ${song.alias ?? ''} ${song.group}`.toLowerCase().includes(normalizedSearch)
      return matchesSearch && (!favoritesOnly || favorites.has(song.id))
    })
  }, [songs, favorites, favoritesOnly, search])

  return { search, setSearch, favoritesOnly, setFavoritesOnly, filteredSongs }
}
