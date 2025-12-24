'use client'
import { useState, useEffect } from 'react'
import { Maximize, Minimize } from 'lucide-react'

export default function FullscreenToggle() {
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch((e) => {
        console.error(`Error attempting to enable fullscreen: ${e.message}`)
      })
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen()
      }
    }
  }

  return (
    <button
      onClick={toggleFullscreen}
      className="fixed bottom-8 right-8 z-[1001] p-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 transition-all duration-300 group shadow-2xl"
      aria-label="Toggle Fullscreen"
    >
      {isFullscreen ? (
        <Minimize className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
      ) : (
        <Maximize className="w-5 h-5 text-neutral-400 group-hover:text-white transition-colors" />
      )}
    </button>
  )
}
