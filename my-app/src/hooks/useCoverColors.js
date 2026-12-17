import { useEffect, useState } from 'react'
import findMainHue from '../utils/findMainHue.js'

// צבעי האתר לפי תמונת השיר. בלי תמונה נשארים צבעי ברירת המחדל.
export default function useCoverColors(cover) {
  const [hue, setHue] = useState(null)

  useEffect(() => {
    let active = true
    const image = new Image()
    image.onload = () => { if (active) setHue(findMainHue(image)) }
    if (cover) image.src = cover
    return () => { active = false }
  }, [cover])

  if (!cover || hue === null) return undefined
  return {
    '--accent': `hsl(${hue} 85% 66%)`,
    '--accent-light': `hsl(${hue} 92% 80%)`,
    '--page': `hsl(${hue} 62% 21%)`,
    '--page-end': `hsl(${hue + 70} 62% 23%)`,
  }
}
