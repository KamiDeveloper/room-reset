'use client'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'

interface HeaderProps {
  progress: number
}

export default function Header({ progress }: HeaderProps) {
  const percentRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const prevProgress = useRef(0)

  useEffect(() => {
    if (barRef.current) {
      gsap.to(barRef.current, { width: `${progress}%`, duration: 1, ease: 'power3.out' })
    }

    if (percentRef.current) {
        const obj = { val: prevProgress.current }
        gsap.to(obj, {
            val: progress,
            duration: 1,
            ease: 'power3.out',
            onUpdate: () => {
                if(percentRef.current) 
                    percentRef.current.innerText = Math.floor(obj.val).toString().padStart(2, '0')
            }
        })
    }
    prevProgress.current = progress
    
  }, [progress])

  return (
    <div className="w-full max-w-5xl mb-32">
      <div className="flex flex-col md:flex-row justify-between items-baseline gap-8 border-b border-neutral-800 pb-12">
        <div>
          <h1 className="heading-font text-6xl md:text-9xl font-bold tracking-tighter leading-none mb-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            ROOM<br/><span className="text-outline italic">RESET</span>
          </h1>
          <p className="text-neutral-500 uppercase tracking-widest text-sm">Framework de Ordenamiento 5S / v.2.0</p>
        </div>
        <div className="text-right flex flex-col items-end">
          <span ref={percentRef} className="heading-font text-7xl font-light">00</span>
          <span className="text-xs uppercase tracking-widest text-neutral-500">Completado</span>
        </div>
      </div>
      
      <div className="h-[2px] w-full bg-border relative overflow-hidden mt-4">
        <div ref={barRef} className="h-full bg-white w-0" />
      </div>
    </div>
  )
}
