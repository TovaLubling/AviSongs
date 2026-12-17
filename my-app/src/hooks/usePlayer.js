import { useRef, useState } from 'react'
import { connectAudio } from '../utils/audioAnalyser.js'
import pickRandom from '../utils/pickRandom.js'

// currentSong הוא השיר שבנגן, גם בהשהיה. playingSong קיים רק בזמן ניגון.
export default function usePlayer(songs) {
  const [playingSongId, setPlayingSongId] = useState(null)
  const [currentSongId, setCurrentSongId] = useState(null)
  const [playbackError, setPlaybackError] = useState('')
  const audioRefs = useRef({})

  const currentSong = songs.find((song) => song.id === currentSongId)
  const playingSong = songs.find((song) => song.id === playingSongId)

  async function playSong(song, fromStart = false) {
    const audio = audioRefs.current[song.id]
    if (!audio) return

    setPlaybackError('')
    if (fromStart) audio.currentTime = 0
    connectAudio(audio)
    try {
      await audio.play()
    } catch (error) {
      // מעבר מהיר לשיר אחר מבטל את ההפעלה הקודמת, וזו אינה תקלה.
      if (error.name === 'AbortError') return
      console.error('Could not play the selected song.', error)
      setPlaybackError(`לא הצלחנו להפעיל את ${song.title}. אפשר לנסות שוב.`)
    }
  }

  function toggleSong(song) {
    if (playingSongId === song.id) audioRefs.current[song.id]?.pause()
    else playSong(song)
  }

  function skipSong(step) {
    const index = songs.findIndex((song) => song.id === currentSongId)
    playSong(songs[(index + step + songs.length) % songs.length], true)
  }

  function seekCurrentSong(time) {
    const audio = audioRefs.current[currentSongId]
    if (audio) audio.currentTime = time
  }

  function playRandomSong(candidates) {
    const others = candidates.filter((song) => song.id !== currentSongId)
    const choices = others.length > 0 ? others : candidates
    if (choices.length === 0) return
    playSong(pickRandom(choices), true)
  }

  function clearPlaying(songId) {
    setPlayingSongId((currentId) => currentId === songId ? null : currentId)
  }

  // אירועי נגן השמע שבתוך כל כרטיס.
  const audioEvents = {
    register(song, element) {
      audioRefs.current[song.id] = element
    },
    play(song) {
      Object.entries(audioRefs.current).forEach(([id, audio]) => {
        if (id !== song.id) audio?.pause()
      })
      setPlaybackError('')
      setCurrentSongId(song.id)
      setPlayingSongId(song.id)
    },
    pause(song) {
      clearPlaying(song.id)
    },
    ended(song) {
      clearPlaying(song.id)
      skipSong(1)
    },
    error(song) {
      setPlaybackError(`לא ניתן לטעון את קובץ השמע של ${song.title}.`)
      clearPlaying(song.id)
    },
  }

  return {
    audioRefs,
    audioEvents,
    currentSong,
    playingSong,
    playbackError,
    setPlaybackError,
    toggleSong,
    skipSong,
    seekCurrentSong,
    playRandomSong,
  }
}
