import { useEffect, useState } from 'react'

const STORAGE_KEY = 'zeilim-favorites'

export default function useFavorites() {
  const [favorites, setFavorites] = useState(
    () => new Set(window.localStorage.getItem(STORAGE_KEY)?.split(',').filter(Boolean) ?? []),
  )

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, [...favorites].join(','))
  }, [favorites])

  function toggleFavorite(songId) {
    setFavorites((currentFavorites) => {
      const nextFavorites = new Set(currentFavorites)
      if (nextFavorites.has(songId)) nextFavorites.delete(songId)
      else nextFavorites.add(songId)
      return nextFavorites
    })
  }

  return { favorites, toggleFavorite }
}
