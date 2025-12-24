'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

interface AchievementOverlayProps {
  show: boolean
  title: string
  onClose: () => void
}

export default function AchievementOverlay({ show, title, onClose }: AchievementOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const msgRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    if (show) {
      const tl = gsap.timeline({
        onComplete: () => {
             gsap.to(containerRef.current, { 
                 opacity: 0, 
                 duration: 1, 
                 delay: 2,
                 onComplete: onClose
             })
        }
      })
      
      // Reset visibility and styles
      gsap.set(containerRef.current, { opacity: 1 }) 
      gsap.fromTo(titleRef.current, 
        { y: 100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, ease: "power4.out" }
      )
      gsap.fromTo(msgRef.current, 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: "power4.out", delay: 0.4 }
      )
    }
  }, [show, onClose])

  if (!show) return null

  return (
    <div ref={containerRef} className="fixed inset-0 z-100 flex items-center justify-center bg-black/95 text-white">
      <div className="text-center px-4">
        <h3 ref={titleRef} className="heading-font text-5xl md:text-8xl font-bold tracking-tighter mb-4">PHASE_CLEAR</h3>
        <p ref={msgRef} className="text-xl md:text-2xl text-neutral-500 uppercase tracking-[0.5em]">{title}</p>
      </div>
    </div>
  )
}
