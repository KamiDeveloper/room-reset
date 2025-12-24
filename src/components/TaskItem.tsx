'use client'
import { Task } from '@prisma/client'
import { Check } from 'lucide-react'
import { useRef } from 'react'
import gsap from 'gsap'
import clsx from 'clsx'

interface TaskItemProps {
  task: Task
  onToggle: (id: number) => void
}

export default function TaskItem({ task, onToggle }: TaskItemProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleClick = () => {
    // Optimistic UI update should happen in parent or via SWR mutate, 
    // but here we just trigger animation and callback
    
    // Animate click
    gsap.to(ref.current, { scale: 0.98, duration: 0.1, yoyo: true, repeat: 1 })
    
    onToggle(task.id)
  }

  return (
    <div 
      ref={ref}
      onClick={handleClick}
      className={clsx(
        "premium-border p-6 flex justify-between items-center group cursor-pointer transition-all duration-300 ease-out select-none", // Changed cursor-none to cursor-pointer as custom cursor might fail on some devices, or stick to none if intended
        "active:scale-98",
        task.isCompleted ? "border-neutral-800 bg-[#0f0f0f]" : "hover:bg-[#1a1a1a] hover:translate-x-2"
      )}
    >
      <span className={clsx(
        "text-lg font-light tracking-wide transition-colors duration-300",
        task.isCompleted ? "text-neutral-600 line-through" : "text-white"
      )}>
        {task.title}
      </span>
      <div className={clsx(
        "transition-opacity duration-300",
        task.isCompleted ? "opacity-100" : "opacity-0"
      )}>
        <Check className="w-5 h-5 text-white" />
      </div>
    </div>
  )
}
