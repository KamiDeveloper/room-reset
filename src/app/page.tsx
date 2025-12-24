'use client'

import { useState, useEffect } from 'react'
import { useTasks } from '@/hooks/useTasks'
import Header from '@/components/Header'
import PhaseSection from '@/components/PhaseSection'
import AchievementOverlay from '@/components/AchievementOverlay'
import CustomCursor from '@/components/CustomCursor'
import FullscreenToggle from '@/components/FullscreenToggle'
import { Info } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

export default function Home() {
  const { tasks, mutate } = useTasks()
  const [achievement, setAchievement] = useState<{show: boolean, title: string}>({ show: false, title: '' })

  const totalTasks = tasks.length
  const completedTasks = tasks.filter(t => t.isCompleted).length
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0

  const getPhaseTitle = (p: number) => {
    switch(p) {
        case 1: return "Clasificación (Seiri)"
        case 2: return "Triaje Crítico"
        case 3: return "Arquitectura de Orden"
        case 4: return "Limpieza (Seiso)"
        default: return "Fase Completada"
    }
  }

  const handleToggle = async (id: number) => {
    const task = tasks.find(t => t.id === id)
    if (!task) return

    // Optimistic update
    const newTasks = tasks.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t)
    // We update local cache immediately
    mutate(newTasks, false) // false = no revalidation yet

    // Phase Completion Check Logic
    // If we are marking it as complete...
    if (!task.isCompleted) {
         const phaseTasks = tasks.filter(t => t.phase === task.phase)
         const othersInPhase = phaseTasks.filter(t => t.id !== id)
         const allOthersCompleted = othersInPhase.every(t => t.isCompleted)
         
         if (allOthersCompleted) {
             setAchievement({ show: true, title: getPhaseTitle(task.phase) })
         }
    }

    try {
        await fetch('/api/tasks/toggle', {
            method: 'POST',
            body: JSON.stringify({ id }),
        })
        mutate() // Revalidate with server
    } catch (e) {
        console.error("Failed to toggle task", e)
        mutate() // Revert/Revalidate on error
    }
  }

  // Scroll Animations
  useEffect(() => {
    // Only run if tasks are present
    if (tasks.length > 0) {
        const ctx = gsap.context(() => {
            gsap.utils.toArray('.phase-section').forEach((section: any) => {
                gsap.fromTo(section, 
                   { opacity: 0, y: 50 },
                   {
                    scrollTrigger: {
                        trigger: section,
                        start: "top bottom-=100px",
                        toggleActions: "play none none none"
                    },
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: "power3.out"
                })
            })
        })
        return () => ctx.revert()
    }
  }, [tasks.length])

  // Group tasks
  const tasksByPhase = [1, 2, 3, 4].map(p => ({
    phase: p,
    title: getPhaseTitle(p),
    tasks: tasks.filter(t => t.phase === p)
  }))

  return (
    <main className="min-h-screen flex flex-col items-center px-6 py-20 select-none cursor-none bg-[#0a0a0a]">
      <CustomCursor />
      <FullscreenToggle />
      <div className="noise" />
      
      <AchievementOverlay 
        show={achievement.show} 
        title={achievement.title} 
        onClose={() => setAchievement({ show: false, title: '' })} 
      />

      <Header progress={progress} />

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-20">
        
        {/* Sidebar */}
        <div className="lg:col-span-4 space-y-8 hidden lg:block">
            <div className="sticky top-20">
                <h4 className="heading-font text-xs mb-4 text-neutral-500 uppercase">La metodología</h4>
                <p className="text-sm text-neutral-400 leading-relaxed italic">
                    "La simplicidad es la máxima sofisticación". Transforma tu entorno caótico en una estación de trabajo de alto rendimiento mediante la eliminación despiadada de lo innecesario.
                </p>
                <div className="mt-12 p-6 border border-neutral-800 rounded-sm">
                    <Info className="w-5 h-5 mb-4 opacity-50 text-white" />
                    <p className="text-xs text-neutral-500 uppercase leading-loose">
                        Instrucciones:<br/>
                        - Toca para completar.<br/>
                        - Mantén el foco.<br/>
                        - El desorden es ruido mental.
                    </p>
                </div>
            </div>
        </div>

        {/* Phases */}
        <div className="lg:col-span-8 space-y-24">
            {tasksByPhase.map(group => (
                <PhaseSection 
                    key={group.phase}
                    phase={group.phase} 
                    title={group.title} 
                    tasks={group.tasks} 
                    onToggle={handleToggle}
                />
            ))}
        </div>

      </div>
      
      <footer className="mt-40 border-t border-neutral-900 w-full max-w-5xl py-12 text-center text-neutral-600">
            <p className="text-[10px] uppercase tracking-[0.4em]">Stay minimalist. Stay productive.</p>
      </footer>
    </main>
  )
}
