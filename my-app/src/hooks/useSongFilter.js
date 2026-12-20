import { useMemo, useState } from 'react'

export default function useSongFilter(songs) {
  const [search, setSearch] = useState('')

  const filteredSongs = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return songs.filter((song) => (
      `${song.title} ${song.alias ?? ''} ${song.group}`.toLowerCase().includes(normalizedSearch)
    ))
  }, [songs, search])

  return { search, setSearch, filteredSongs }
}
